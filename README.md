# 🌿 ENVIRYX

> **Report it. Track it. Resolve it.**
> A civic and environmental complaint system connecting citizens with the departments that can act.

## 🎯 Why ENVIRYX?
People often don't know where to report a civic problem or what happened after they did. ENVIRYX gives each complaint a department, a status and photo evidence in one place.

## 👥 Who uses it
| Role | What they can do |
|------|------------------|
| 🧑 Citizen | File complaints by form or voice, attach photos, track status |
| 👷 Officer | View, assign and update complaints of their department |
| 🛡️ Admin | Manage all complaints, block users, post notices |

## 🔄 How a complaint flows
```mermaid
flowchart TD
    A([Citizen logs in]) --> B[File complaint: form or voice]
    B --> C[Add location and photos]
    C --> D[Rule-based photo screening]
    D --> E[(Saved in database)]
    E --> F[Department officer reviews]
    F --> G{Decision}
    G -->|Work needed| H[In progress]
    H --> I[Resolved]
    G -->|Fake evidence| J[Rejected]
    I --> K([Citizen sees the status])
    J --> K
```

## 🏗️ Architecture
```mermaid
flowchart LR
    UI[React frontend] -->|REST API| API[Express server]
    API --> AUTH[Login and role checks]
    AUTH --> DB[(SQLite)]
```

## 🗄️ Database
| Table | Stores |
|-------|--------|
| users | Accounts, roles, salted password hashes |
| sessions | Login tokens, valid for 7 days |
| complaints | Complaint details, department, status |
| photos | Evidence images |
| settings | Site notice and blocked users |

## 🔌 API
| Method | Route | Purpose |
|--------|-------|---------|
| POST | `/api/signup`, `/api/login`, `/api/logout` | Accounts |
| GET | `/api/data` | Data allowed for your role |
| POST | `/api/complaints` | File a complaint |
| PUT | `/api/complaints/:id` | Update (officer, admin) |
| DELETE | `/api/complaints/:id` | Delete (admin) |
| GET, POST | `/api/complaints/:id/photos` | View and add photos |
| PUT | `/api/settings/:key` | Notice and blocking (admin) |

## 🚀 Getting started
Requires Node.js 22.13 or newer.

```bash
git clone https://github.com/Sujitha-0407/enviryx.git
cd enviryx
npm install
npm start
```
Open http://localhost:3001

Optional environment variables: `PORT`, `ADMIN_PASSWORD`, `OFFICER_CODE`.

## 📁 Project structure
```
enviryx/
├── public/    # App logic and API connection
├── server/    # Express API and SQLite
├── src/       # React components and styles
└── package.json
```

## ⚠️ Current limitations
- Photo screening is rule-based and can make mistakes
- The activity log is stored only in the browser
- Much of the app logic is plain JavaScript inside the React app

## 🔮 Future scope
- Online deployment with a hosted database
- Email or SMS status alerts
- Map view of complaint hotspots
- Trained model for evidence verification

## 👩‍💻 Author
**Sujitha** · [GitHub](https://github.com/Sujitha-0407)
