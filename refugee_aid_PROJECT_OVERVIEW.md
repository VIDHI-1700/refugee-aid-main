# Refugee Aid Project Overview

## 🎯 Project Description
Refugee Aid is a full-stack web platform to support refugee and aid coordination:
- **Frontend**: React + Vite + Tailwind CSS (refugee_aid/) - Landing, Aid Requests, Volunteer Signup, User/Volunteer Dashboards, Refugee Details, Auth.
- **Backend**: Node.js/Express + MongoDB (backend/) - APIs for auth, aid requests, volunteers, admin.
- **Data Tools**: Python scripts (python/) - PDF extraction (e.g., DefendHER women safety data → JSON for integration).

Partners: UNHCR, UNICEF, Red Cross (logos in public/).

## 📁 File Structure (refugee_aid/ - Base Frontend)

```
refugee_aid/
├── public/
│   ├── images/partner/ (unhcr.png, unicef.png, redcross.png, save.png)
│   └── vite.svg
├── src/
│   ├── components/ (Footer.jsx, Navbar.jsx, ServiceCard.jsx)
│   ├── layouts/ (AuthLayout.jsx, PublicLayout.jsx)
│   ├── pages/
│   │   ├── about.jsx
│   │   ├── AidRequest.jsx
│   │   ├── Contact.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── services.jsx
│   │   ├── UserDashboard.jsx
│   │   ├── VolunteerDashboard.jsx
│   │   ├── VolunteerForm.jsx
│   │   └── refugee/RefugeeDetails.jsx
│   ├── routes/AppRoutes.jsx
│   ├── App.jsx / main.jsx / index.css / App.css
│   └── styles/global.css
├── package.json (React 18, Tailwind, React Router, Axios, Framer Motion)
├── vite.config.js
├── README.md (Vite template)
└── .gitignore / eslint.config.js
```

**Related Dirs**:
- `backend/`: server.js, models (User, Request, Volunteer), routes/controllers for API.
- `python/`: pdf_data_extractor.py, defendher_data.json (safety stats/features), black_format.py.

## 🚀 Setup & Run

### 1. Frontend (refugee_aid/)
```bash
cd refugee_aid
npm install
npm run dev  # http://localhost:5173
# npm run build && npm run preview
```

### 2. Backend
```bash
cd backend
npm install
# Set .env (MONGO_URI, JWT_SECRET)
npm run dev  # nodemon server.js (default port 5000)
```

### 3. Python Data Tools
```bash
cd python
pip install -r requirements.txt  # black, pymupdf
python pdf_data_extractor.py     # Regenerate defendher_data.json
```

## 📊 Design Inspiration: DefendHER Blackbook PDF Style
The refugee_aid project adopts the **visual and structural style** from `python/Defendher Blackbook.pdf` (BCA project report on DefendHER Women Safety Android App).

**PDF Content Summary** (not integrated data - style reference only):
- **Document Style**: Formal project report layout (cover, certificate, TOC, sections with figures/tables).
- **Key Sections**: Introduction, Objectives, Stats Visualization, Tech Specs (Android/Java/Firebase), SDLC/Waterfall, UML Diagrams (Class/UseCase/Activity/Sequence/ER/DFD), Modules, Gantt Chart, App Screenshots.
- **Visual Elements**: Charts (crime stats pie chart, IPC offenses), Gantt timeline, app UI previews (onboarding, login, SOS/home, contacts, helplines, settings).
- **Data Highlights** (for styling inspiration):
  | Crime Type | Percentage |
  |------------|------------|
  | Cruelty by husband/relatives | 31.4% |
  | Kidnapping/abduction | 19.2% |
  | Assault on modesty | 18.7% |
  | Rape | 7.1% |

**Style Applied**: Formal sections, data tables/charts, diagrams, screenshots → Used in refugee_aid pages/docs.

## ✅ Current TODOs (Consolidated)
### Completed
- [x] Python Black formatter (`python/black_format.py`).
- [x] PDF Extraction: Defendher Blackbook → JSON.

### Next

- [ ] Connect frontend Axios to backend APIs (AidRequest.jsx → POST /api/requests).
- [ ] Deploy: Vercel (frontend), Render (backend), MongoDB Atlas.
- [ ] Add auth flow (Login → protected routes).
- [ ] Test volunteer/refugee flows.

**View App**: `cd refugee_aid && npm run dev`
**Data Sample**: `cat python/defendher_data.json`

Last Updated: $(date)
