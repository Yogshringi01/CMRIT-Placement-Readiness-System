# BrokeGuard — BLR IT Fresher 30-Day Payday Survival Calc

A single-file (`index.html`) interactive payday survival calculator built for Bengaluru IT freshers and salaried professionals to track daily spending against a dynamic 30-day cap, spot monthly money leaks, and survive from payday to payday.

## Live Demo
- **Live URL:** *(Add your Vercel deployment URL here)*
- **Repository:** *(Add your GitHub repository URL here)*

## Core Features
- **30-Day Dynamic Daily Cap Engine:** Computes your starting daily allowance from `(Monthly Salary + Extra Cash Buffer - Day 30 Reserve) / 30` and automatically recalculates remaining daily limits after every logged day.
- **Green `✓` vs. Red `✗` Accountability Loop:**
  - **Green `✓`:** Stay within today's daily cap and protect upcoming days.
  - **Red `✗`:** Overspend today, log what you spent on, and watch tomorrow's cap shrink automatically so you don't run dry before Day 30.
- **Interactive 7-Column Payday Calendar:** Starts from any chosen cycle start date, highlights `Payday` (Day 1) and `D30` (Day 30), shows status ticks/crosses and caps per date, and lets you click any day to log or edit expenses.
- **Animated 2049 Hologram Alert:** Live status-reactive hologram (`SURPRISINGLY SOLVENT`, `YOU LOOK BROKE-ISH`, or `YOU LOOK BROKE`) with an animated scan beam and dynamic cap feedback.
- **Quick Bengaluru Presets & Last Month Leak Diagnostics:** Switch between `₹30k Fresher`, `₹55k BLR PG`, and `₹75k Party` presets, audit last month's top drains (PG & bills, Zomato & dining out, pubs & drinks, cab/auto/metro, shopping & splits), and export a `.txt` summary report.
- **Local Persistence:** Automatically saves progress in `localStorage` with zero backend setup required.

## Tech Stack
- **Frontend:** HTML5, CSS3 (Grid, Flexbox, CSS animations, glass/neon dark UI), Vanilla JavaScript (`localStorage`, Blob `.txt` export)
- **Deployment:** Vercel

## Run Locally
1. Clone or download the repository.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Brave).

## Project Structure
```text
.
├── index.html      # Complete BrokeGuard application (styles, SVG hologram, & survival engine)
├── README.md       # Project documentation
└── screenshot.png  # Application preview screenshot