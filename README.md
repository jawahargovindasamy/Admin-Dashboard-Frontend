# LMS Admin Dashboard Frontend

This repository houses the frontend client for the LMS Admin Dashboard. It is built using React, Vite, Tailwind CSS v4, and Recharts, delivering a premium, fully responsive analytics interface for administrators.

---

## 🛠️ Tech Stack

*   **Framework**: React (v18)
*   **Build Tool**: Vite (with Rolldown compiler)
*   **Styling (CSS)**: Tailwind CSS v4 (native `@tailwindcss/vite` integration)
*   **Charts & Visualizations**: Recharts
*   **Icons**: Lucide React
*   **HTTP Client**: Fetch API

---

## 📁 Directory Structure

```text
frontend/
├── public/
│   └── _redirects            # Netlify routing configuration (SPA support)
├── src/
│   ├── components/           # Reusable UI layouts
│   │   ├── charts/           # Visual data chart components
│   │   │   ├── AssignmentSubmissionChart.jsx # Doughnut chart with active hover and tooltips
│   │   │   ├── AttendanceTrendChart.jsx      # Line chart tracking weekly percentages
│   │   │   ├── CourseEnrollmentChart.jsx     # Horizontal bar chart showing course popularity
│   │   │   ├── TeacherAvailabilityChart.jsx  # Stacked bar chart showing slot statuses
│   │   │   └── TeacherPerformanceChart.jsx   # Vertical bar chart tracking class completion
│   │   ├── FilterBar.jsx     # Dropdown filters for dates, teachers, and courses
│   │   └── RecentActivitiesPanel.jsx # Audit log list and full history modal
│   ├── context/
│   │   └── AuthContext.jsx   # Auth provider, JWT storage, and global API endpoints
│   ├── pages/
│   │   ├── Login.jsx         # Sign-in panel with error handling
│   │   └── Dashboard.jsx     # Responsive grid container loading data aggregates
│   ├── App.jsx               # Navigation route manager
│   ├── index.css             # Tailwind v4 import directives
│   └── main.jsx              # React DOM mounting entrypoint
├── vite.config.js            # Vite configuration with Tailwind CSS v4 plugin
├── package.json              # Frontend packages and scripts
└── README.md                 # This documentation file
```

---

## 🚀 Setup & Installation

### 1. Install Dependencies
Run the following command in the `/frontend` directory:
```bash
npm install
```

### 2. Configure Backend API URL
Open [src/context/AuthContext.jsx](file:///D:/Admin%20Dashboard/frontend/src/context/AuthContext.jsx) and set your target backend API URL.
*   **Local Development**: `http://localhost:5000` (default)
*   **Production**: Set to your hosted Render backend service URL.

### 3. Run Development Server
Start the local development server:
```bash
npm run dev
```
Open your browser and navigate to [http://localhost:5173](http://localhost:5173).

### 4. Build for Production
Generate the optimized static bundle in the `/dist` output directory:
```bash
npm run build
```

---

## ✨ Key Features & Highlights

### 📊 Interactive Visualizations & Tooltips
*   **Active Shape Sector Highlight**: Hovering over the doughnut chart (Student Assignment Submission) triggers a smooth `+6px` outer radius expansion on the active segment, powered by Recharts `<Sector>`.
*   **Custom Dark Tooltip**: Hovering over the doughnut slices renders a styled dark-slate popup showing the name, percentage, and raw count, formatted as: `Submitted 70%(224)`.
*   **Event Pass-through**: The central text overlay (`Total 320 Assignments`) is configured with the `pointer-events-none` class. This ensures mouse hover events pass through straight to the SVG chart slices underneath.

### ℹ️ Integrated Help Information Screens
*   Clicking the `i` (info) button on any chart opens a glassmorphic overlay containing descriptive information about the chart.
*   **Smart Dismiss Actions**:
    *   Clicking the **"Close"** button closes the screen.
    *   Clicking **outside the chart card** anywhere on the page automatically closes the screen.
    *   Accidental clicks inside the card boundaries do *not* dismiss the information screen.

### 📋 System Audit Logs & Modals
*   **Dashboard View**: Displays exactly **5 records** by default to maintain layout symmetry with the charts.
*   **View All Modal**: Clicking **"View All"** launches a scrollable modal overlay that pulls up to 100 full logs from the backend audit trail, complete with scroll bar styling and close functionality.

### 📱 Responsive Layout Columns
The grid system rearranges columns fluidly to fit any viewport size:
*   **Mobile & Tablet**: `1 Column`
*   **Desktop (1024px)**: `2 Columns`
*   **High-Res Desktop (1140px up to 4K)**: `3 Columns`

---

## ☁️ Deployment Guidelines (Netlify)

When deploying this React client to **Netlify**:

1.  **Build Settings**:
    *   **Build Command**: `npm run build`
    *   **Publish Directory**: `dist`
2.  **Redirects Rule**:
    The [public/_redirects](file:///D:/Admin%20Dashboard/frontend/public/_redirects) file is pre-configured with:
    ```text
    /*    /index.html   200
    ```
    This directs all browser requests to `index.html`, allowing React Router to handle Single Page App (SPA) pathing correctly and preventing `404 Not Found` errors on page refresh.
