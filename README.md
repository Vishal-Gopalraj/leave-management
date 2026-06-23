# LeaveDesk — Leave Management System

A full-featured Leave Management System built with React.

## Features

| Module | Details |
|---|---|
| 🔐 Auth | Employee registration & login with role-based access |
| 📋 Apply Leave | Apply for Annual / Sick / Casual / Maternity leave |
| 📅 Leave History | View all requests, filter by status, cancel pending |
| ✅ Admin Approvals | Approve/reject with optional remarks |
| 👥 Employee Management | View all staff, balances, and request counts |
| 📊 Reports Dashboard | Charts: monthly trend, by type, by dept, KPIs, CSV export |
| 💰 Balance Tracking | Real-time leave balance with visual progress bars |

## Setup & Run

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## Demo Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@company.com | admin123 |
| Employee | alice@company.com | pass123 |
| Employee | bob@company.com | pass123 |
| Employee | carol@company.com | pass123 |

## Project Structure

```
src/
├── context/
│   └── AppContext.js       # Global state (users, leaves, balances)
├── pages/
│   ├── AuthPage.js         # Login & Register
│   ├── EmpDashboard.js     # Employee home
│   ├── ApplyLeave.js       # Leave application form
│   ├── LeaveHistory.js     # Employee leave history + cancel
│   ├── AdminDashboard.js   # Admin overview
│   ├── AdminApprovals.js   # Approve/reject requests
│   ├── AdminEmployees.js   # Employee roster
│   └── AdminReports.js     # Analytics charts + CSV export
├── components/
│   └── Sidebar.js          # Navigation sidebar
├── App.js                  # Root with routing
├── index.js
└── index.css               # Global styles + design tokens
```

## Notes
- Data is in-memory (resets on page refresh). To persist, swap `useState` with `localStorage` in `AppContext.js`.
- Working days are calculated automatically (weekends excluded).
- Leave balance is deducted automatically on approval.
