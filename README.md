# 🚌 Public Transit Tracker

A React + Vite app that simulates a real-time bus and train schedule tracker. It fetches data from a public API, maps it to bus routes, and shows upcoming departures with statuses, platforms, and ETAs — with auto-refresh every 30 seconds.

---

## 🚀 How to Run

```bash
# 1. Go into the project folder
cd "Public Transit/vite-project"

# 2. Install packages
npm install

# 3. Start the dev server
npm run dev

# 4. Open your browser at
http://localhost:5173
```

---

## 🧭 How to Use the App

| Action | How |
|---|---|
| Switch route | Use the **dropdown** or click any **route chip** button |
| Manually refresh | Click the **🔄 Refresh** button in the header |
| Toggle auto-refresh | Click **Auto-refresh ON/OFF** button |
| See next bus | Look at the **"Next Arriving"** card and the **NEXT** badge in the table |

---

## 📁 Project Structure

```
src/
│
├── App.jsx                  ← Main brain of the app (state + logic)
│
├── index.css                ← Global styles + Tailwind setup
├── main.jsx                 ← Entry point, mounts App into the page
│
└── components/
    ├── Header.jsx            ← Blue top bar with title
    ├── RefreshControls.jsx   ← Refresh button + Auto-refresh toggle
    ├── StatusBar.jsx         ← 3 info cards (route, next bus, last updated)
    ├── StatCard.jsx          ← Reusable single info card
    ├── RouteSelector.jsx     ← Dropdown + chip buttons to pick a route
    ├── RouteChips.jsx        ← The clickable route chip buttons
    ├── ScheduleTable.jsx     ← Table of upcoming departures
    ├── DepartureRow.jsx      ← One row in the table (single bus departure)
    ├── StatusBadge.jsx       ← Colored pill: On Time / Delayed / Scheduled
    ├── SkeletonRow.jsx       ← Animated loading placeholder row
    └── EmptyState.jsx        ← "No data" message when list is empty
```

---

## 🧠 How the Code Works (Simple Explanation)

### `App.jsx` — The Brain
This is where all the important logic lives.

**State (data the app remembers):**
```js
const [routes]        // List of all 6 bus routes
const [selectedRoute] // Which route the user picked
const [schedule]      // List of upcoming buses for that route
const [lastUpdated]   // Time of the last fetch
const [loading]       // true while fetching, false when done
const [error]         // Stores error message if fetch fails
const [autoRefresh]   // true = auto-refresh every 30s is ON
```

**`fetchSchedule` function:**
- Calls `axios.get(...)` to download data from the internet
- Passes the data to `buildSchedule()` to turn it into bus timings
- Updates `schedule` and `lastUpdated`

**`buildSchedule(todos, routeId)` function:**
- The API returns a list of 200 "todo" items (it's a fake test API)
- We take 8 of those todos for each route (by using an offset based on route ID)
- We convert each todo into a bus departure: give it a time, stop name, platform, and status
- Status is decided by checking the todo's `completed` field and ID

**Two `useEffect` hooks:**
1. **Route change effect** — whenever `selectedRoute` changes, re-fetch the schedule
2. **Auto-refresh effect** — sets up a timer using `setInterval` to call `fetchSchedule` every 30 seconds. When auto-refresh is turned OFF, the timer is cleared

**Derived value:**
```js
const nextArriving = schedule.reduce(...)
// Finds the entry with the smallest minutesAhead value = the next bus
```

---

### `Header.jsx` + `RefreshControls.jsx` — Top Bar
- `Header` shows the app title and subtitle
- It renders `RefreshControls` inside it
- `RefreshControls` has two buttons:
  - **Auto-refresh toggle** — changes color (green = ON, gray = OFF) and shows a pulsing dot
  - **Refresh button** — calls `fetchSchedule`, spins the icon while loading

---

### `StatusBar.jsx` + `StatCard.jsx` — Info Cards Row
Three cards shown at the top of the main content:

| Card | What it shows |
|---|---|
| Active Route | The currently selected route name and path |
| Next Arriving | Time of the next bus, how many minutes away |
| Last Updated | The clock time of the last successful fetch |

`StatCard` is a reusable component — you pass it a label, value, subtitle, icon, and color, and it renders a styled card. This way you avoid repeating the same card HTML three times.

---

### `RouteSelector.jsx` + `RouteChips.jsx` — Route Picker
Two ways to switch routes:
1. **Dropdown (`<select>`)** — standard HTML dropdown showing all route labels
2. **Chip buttons** — small pill-shaped buttons for quick switching

`RouteChips` is separated out because it's a standalone piece of UI with its own logic (highlighting the selected chip).

---

### `ScheduleTable.jsx` — The Departure Table
The main table showing 8 upcoming departures.

- While loading → renders 6 `SkeletonRow` components (gray animated placeholders)
- When loaded → renders one `DepartureRow` per schedule entry
- When empty → renders `EmptyState`

**Table columns:** `#` · Departure Time · Next Stop · Platform · Status · ETA

---

### `DepartureRow.jsx` — One Bus Row
Each row in the table. It receives a single `entry` object and an `isNext` boolean.

- If `isNext` is true → row gets a green background + a pulsing **NEXT** badge
- Platform gets a blue box
- Status is shown via `StatusBadge`
- ETA shows "Arriving now" if less than 2 minutes away

---

### `StatusBadge.jsx` — Status Pill
A small colored badge based on status:

| Status | Color | Icon |
|---|---|---|
| On Time | 🟢 Green | ✅ |
| Delayed | 🔴 Red | ⚠️ |
| Scheduled | 🟡 Yellow | 🕒 |

---

### `SkeletonRow.jsx` — Loading Placeholder
When data is being fetched, real rows are replaced with skeleton rows — gray animated bars that pulse. This gives a smooth loading experience instead of a blank screen.

---

### `EmptyState.jsx` — No Data View
A centered message shown when the schedule array is empty. Shows a bus stop icon and tells the user to select a route or refresh.

---

## 🌐 API Used

**JSONPlaceholder** — `https://jsonplaceholder.typicode.com/todos`

This is a free fake REST API used for practice. It returns 200 todo items. Since there's no real transit API, we creatively map the todos to bus schedules:
- `todo.completed` → On Time or Scheduled
- `todo.id % 5 === 0` (and not completed) → Delayed
- Each route uses a different slice of 8 todos (offset by route ID)
- Departure times are calculated from the current time + `minutesAhead`

---

## 🛠️ Technologies Used

| Tool | Purpose |
|---|---|
| **React 18** | UI components and state management |
| **Vite** | Fast development server and build tool |
| **Tailwind CSS** | Utility-first styling |
| **Axios** | HTTP requests to fetch API data |
| `useState` | Store and update app data |
| `useEffect` | Run code on load / when route changes / set timers |
| `useCallback` | Prevent unnecessary re-creation of `fetchSchedule` |

---

## 💡 Key React Concepts Practiced

- **State lifting** — `schedule`, `selectedRoute` etc. live in `App` and are passed down as props
- **Derived state** — `nextArriving` is computed from `schedule` without storing it separately
- **useEffect dependencies** — fetch runs when `selectedRoute.id` changes
- **Cleanup function** — `return () => clearInterval(interval)` in useEffect stops the timer when component unmounts or auto-refresh is toggled off
- **Conditional rendering** — loading skeletons, empty state, error banner
- **Component decomposition** — each component has one clear job
