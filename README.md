# Könyvkezelés

React + TypeScript + Bootstrap alkalmazás könyvek listázására és inline szerkesztésére, json-server backenddel.

## Indítás

Két terminálban:

```bash
npm run server   # json-server: http://localhost:3000/books
npm run dev      # Vite dev szerver: http://localhost:5173
```

## Fájlok

- `db.json` – a json-server adatbázisa
- `src/types.ts` – `Book` interfész, kategóriák, API URL
- `src/App.tsx` – lekérés (useEffect + async/await), betöltés/hiba kezelése, kártyalista
- `src/components/BookCard.tsx` – inline szerkesztés, Mentés (PUT), visszajelzés, feltételes renderelés
