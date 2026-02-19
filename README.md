# NeerNalan 2.0 - Client-Side AI Water Monitoring

## Overview
NeerNalan 2.0 is a "Hackathon-Winning" grade web portal for SDG Goal 6 (Clean Water and Sanitation). It features a fully autonomous frontend simulation of AI analysis, geospatial clustering, and municipal workflows.

**🏆 Key Features:**
1. **Client-Side AI Simulation:** Instant turbidity checks and verify safety scores.
2. **Triadic Clustering:** Auto-detects issue clusters within 50m radius.
3. **Live Situation Room:** Interactive Leaflet heatmap with real-time updates.
4. **Gamified Reporting:** Users track their contributions.
5. **Municipal Admin Dashboard:** Simulated escalation to WhatsApp.

## Tech Stack
- **Frontend:** React + Vite + TailwindCSS
- **Animations:** Framer Motion
- **Maps:** Leaflet.js
- **State Management:** React Context + LocalStorage Persistence

## How to Run

### Automated Start
Run the simplified startup script:
```powershell
.\run-app.ps1
```

### Manual Start
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

## Credentials (Dummy Data)
The system auto-populates realistic data. You can log in with:
- **Admin:** `admin@neernalan.com` / `password123`
- **Citizen:** `user@neernalan.com` / `password123`
- Or simply **Register** a new account to see persistence in action.

## Project Structure
- `/frontend/src/utils/mockService.js` -> Contains all the "Backend" logic (AI, DB, Auth).
- `/frontend/src/pages` -> Premium UI pages.
