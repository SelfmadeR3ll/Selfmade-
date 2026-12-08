# RouteReady

A route-planning and dispatch app for **landscaping, pest control, delivery** and other field-service businesses
(cleaning, pool service, HVAC/plumbing). It works in any browser on a phone, tablet or computer, and you can install it to your home screen.

## What it does

| Tab | For | What you can do |
|---|---|---|
| 🏠 **Today** | Owner / dispatcher | Jobs, completions, revenue and miles for the day. Each crew's progress, plus jobs with no crew yet. |
| 🗺️ **Route** | Dispatcher | Map of a crew's stops in order. **Optimize** finds the shortest route and respects arrival windows. Drag stops to reorder by hand. **Navigate** opens the whole route in Google Maps. |
| 📋 **Jobs** | Dispatcher | Add or edit jobs (service, crew, time window, price, notes) and export the day to CSV. |
| 👥 **Customers** | Office | Addresses (found on the map automatically), gate codes and pet notes, and **recurring service** (weekly, every 2 weeks or monthly). One tap creates the recurring jobs for a day. |
| 🚚 **Driver** | Crew in the field | Shows the next stop in big buttons: Navigate, Call, Text "On my way", Job complete (with a note and the amount), or Skip (with a reason). |
| ⚙️ **Setup** | Owner | Business name, industry (loads a starter list of services and prices), home base, start time, crews and drivers, services, backup and restore. |

## Run it

No install or build is needed. Open `index.html` in a browser, or host the `routeready/` folder on any static host
(GitHub Pages, Netlify, Vercel). On a phone, use **Add to Home Screen** to install it like an app.

The app opens with sample data. Go to **Setup**, then **Erase everything**, to start fresh.

## Notes

- Data is saved **on the device** (browser storage). Use **Setup → Download backup** to move it between devices.
  To share live data across a team, the next step would be a shared backend such as Supabase or Firebase.
- Maps use OpenStreetMap and address lookup uses Nominatim. Both are free and need an internet connection.
- Route optimization uses nearest-neighbor plus 2-opt over straight-line distance × 1.3 to approximate roads.
  Times are estimates based on the average speed set in Setup.
- Google Maps navigation takes up to 10 stops at a time.

## Files

- `index.html`: page layout
- `styles.css`: styling (works on phones)
- `app.js`: app logic, storage and screens
- `routing.js`: distance, optimization and arrival-time math (no browser needed, so it can be tested in Node)
- `sw.js`, `manifest.json`, `icon.svg`: installable app and offline support
