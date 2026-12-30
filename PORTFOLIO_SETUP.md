# Embedding Livy UI Highlights in a 3D MacBook Hero

A step-by-step guide to showcasing curated **Livy UI** screenshots inside a 3D interactive MacBook mockup on your portfolio home hero page — without embedding the full live application.

---

## 1. Organized WebP Screenshots (`public/images/livy-ui/`)

All 7 screenshots are converted to **WebP (`-q 85`)** and ordered in the natural **user journey** starting from the Home Page:

| Order | Filename | What It Shows |
|---|---|---|
| 1 | `01-workspace-home.webp` | `Welcome to Livy UI` workspace launcher (SQL Studio vs Dashboards) |
| 2 | `02-sql-editor-welcome.webp` | Clean SQL Studio empty/welcome screen (`Spark, Doris, or DuckDB`) |
| 3 | `03-sql-studio-duckdb.webp` | Multi-engine Compute sidebar (Spark / Doris / DuckDB), Monaco SQL editor, unified `Export ▾` button, Result Table & Run History |
| 4 | `04-dashboards-welcome.webp` | Dashboards & Visual Analytics launcher (Import JSON / New Dashboard / Load Benchmark Demo) |
| 5 | `05-dashboard-overview.webp` | BI Dashboard overview: KPI cards, CSV File Upload (upsert/merge key), dynamic Filters, Monthly bar chart & Donut gauge |
| 6 | `06-dashboard-trends-rankings.webp` | Daily Outgoing Spend trend line & horizontal bar rankings (Top Categories / Counterparties) |
| 7 | `07-dashboard-advanced-charts.webp` | Calendar Heatmap, Day × Hour Matrix Heatmap, Sankey Money Flow, Bar distribution & Transaction Ledger |

> [!WARNING]
> **Privacy Check Before Publishing:** `05-dashboard-overview.webp`, `06-dashboard-trends-rankings.webp`, and `07-dashboard-advanced-charts.webp` display real Google Pay transaction details (counterparty names, bank/card suffixes, UPI IDs, and amounts). Before deploying publicly, consider blurring sensitive fields or re-capturing with the table-free **Benchmark Demo** dashboard.

> [!TIP]
> **Optional Tight Crop:** These screenshots include the Chrome browser toolbar at the top. Cropping the browser chrome lets Livy UI fill the MacBook screen edge-to-edge.

---

## 2. Reusable 3D MacBook Mockup Component

### Option A — Pure CSS 3D Perspective (Lightweight, Zero Extra Deps)

```jsx
// src/components/LivyMacBookHero.jsx
import { useState, useEffect } from "react";

const SLIDES = [
  {
    id: "workspace-home",
    label: "Home",
    src: "/images/livy-ui/01-workspace-home.webp",
    caption: "Choose between SQL Studio and Declarative BI Dashboards from a clean launcher.",
  },
  {
    id: "sql-studio",
    label: "SQL Studio",
    src: "/images/livy-ui/03-sql-studio-duckdb.webp",
    caption: "Multi-engine SQL workbench (Spark, Doris & DuckDB) with Run History and multi-sheet XLSX export.",
  },
  {
    id: "dashboard-overview",
    label: "BI Dashboards",
    src: "/images/livy-ui/05-dashboard-overview.webp",
    caption: "Declarative dashboards with KPI cards, CSV ingestion, dynamic filters, and global ECharts themes.",
  },
  {
    id: "trends-rankings",
    label: "Trends & Rankings",
    src: "/images/livy-ui/06-dashboard-trends-rankings.webp",
    caption: "Interactive daily trend lines and horizontal bar rankings powered by in-browser DuckDB-WASM.",
  },
  {
    id: "advanced-charts",
    label: "Heatmaps & Flow",
    src: "/images/livy-ui/07-dashboard-advanced-charts.webp",
    caption: "Calendar heatmaps, Day × Hour matrices, Sankey money-flow diagrams, and filterable data tables.",
  },
];

export default function LivyMacBookHero() {
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState({ x: 6, y: -10 });

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => (i + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10 + 4, y: nx * 14 });
  };

  const handleMouseLeave = () => setTilt({ x: 6, y: -10 });
  const current = SLIDES[active];

  return (
    <div
      className="flex flex-col items-center gap-5 select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Perspective Stage */}
      <div style={{ perspective: "1400px" }} className="w-full max-w-4xl">
        <div
          className="transition-transform duration-300 ease-out"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          {/* MacBook Lid / Screen */}
          <div className="relative mx-auto w-[92%] rounded-t-2xl border-[10px] border-neutral-900 bg-black shadow-2xl ring-1 ring-white/15">
            {/* Camera Notch */}
            <div className="mx-auto mb-1 h-2.5 w-24 rounded-b-lg bg-neutral-900 flex items-center justify-center">
              <span className="h-1.5 w-1.5 rounded-full bg-neutral-700" />
            </div>

            {/* 16:10 Screen Viewport */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-b-md bg-neutral-950">
              {SLIDES.map((slide, idx) => (
                <img
                  key={slide.id}
                  src={slide.src}
                  alt={slide.label}
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
                    idx === active ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* MacBook Base / Hinge */}
          <div className="relative mx-auto h-3.5 w-full rounded-b-xl bg-gradient-to-b from-neutral-600 via-neutral-700 to-neutral-800 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.65)]">
            <div className="mx-auto h-1.5 w-28 rounded-b-md bg-neutral-900/70" />
          </div>
        </div>
      </div>

      {/* Slide Switcher Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActive(idx)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
              idx === active
                ? "bg-sky-500/20 text-sky-300 border border-sky-400/50"
                : "bg-white/5 text-neutral-400 border border-white/10 hover:text-white"
            }`}
          >
            {slide.label}
          </button>
        ))}
      </div>

      <p className="text-xs text-neutral-400 text-center max-w-lg">{current.caption}</p>
    </div>
  );
}
```

### Option B — Full WebGL 3D Model (`@react-three/fiber` + `@react-three/drei`)
If you want true 360° orbit / floating animation with a `.glb` MacBook model:
```bash
npm install three @react-three/fiber @react-three/drei
```
Apply each screenshot as a `THREE.Texture` (`useTexture(slide.src)`) to the screen mesh material and swap `map` when the user clicks a feature pill.

---

## 3. Portfolio Copy / Highlights You Can Reuse

- **Tagline:** *Multi-Engine SQL Studio & Declarative BI Workbench in the Browser*
- **Key Features:**
  - Apache Spark (Livy), Apache Doris, and in-browser **DuckDB-WASM**
  - **38+ built-in BI widgets** with drag/resize grid, version control, and cross-filtering
  - **Global Apache ECharts Theme Designer** (live preview + official JSON import/export)
  - **Document Picture-in-Picture (PiP)** floating live widgets with Auto-PiP docking
  - **One-click Widget & Full-Dashboard PNG export** + unified multi-sheet **Excel (`.xlsx`)** export
  - **AI SQL Copilot** with BYOK / Ollama / Gemini support and `DOMPurify`-sanitized rendering
