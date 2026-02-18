# Companion 🎭

Experience events together — book tickets for movies, concerts, sports & more, and find companions to share unforgettable moments.

## Tech Stack

- **Frontend**: React + Vite + TypeScript + Tailwind CSS + shadcn/ui
- **Backend**: PHP + MySQL

---

## Getting Started

### Frontend

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the dev server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

### Backend (Database Setup)

1. Start your local server (XAMPP, WAMP, or similar)
2. Open phpMyAdmin and run the SQL in `backend/setup.sql`
3. Place the `backend/` folder inside your server's `htdocs` or `www` directory
4. Update the `BACKEND_URL` in `validation.html` to point to your PHP files

### Database Config

Edit `backend/db.php` to update your database credentials if needed:
```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'companion_db');
```

---

## Project Structure

```
companion/
├── src/
│   ├── assets/events/       # Event images
│   ├── components/
│   │   ├── ui/              # shadcn/ui components (only used ones)
│   │   ├── booking/         # Booking flow components
│   │   ├── Header.tsx
│   │   ├── HeroBanner.tsx
│   │   ├── CategoryTabs.tsx
│   │   ├── EventFilters.tsx
│   │   ├── EventGrid.tsx
│   │   └── EventCard.tsx
│   ├── data/
│   │   └── mockData.ts      # Events, companions, seat generator
│   ├── hooks/
│   │   └── use-toast.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── pages/
│   │   ├── Index.tsx
│   │   ├── EventDetails.tsx
│   │   ├── Booking.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── backend/
│   ├── db.php               # DB connection helper
│   ├── register.php         # Registration endpoint
│   ├── login.php            # Login endpoint
│   └── setup.sql            # Database schema
├── validation.html          # Signup page (connects to backend)
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── tsconfig.json
```
