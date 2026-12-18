# PulseCheck — API Health Monitor

PulseCheck is a full-stack API health monitoring platform that automatically checks API endpoints, tracks their availability and response times, and provides historical performance insights through an interactive dashboard.

## Screenshots

### Dashboard

![PulseCheck Dashboard](screenshots/dashboard.png)

### Monitor Details & Response Time Analytics

![Monitor Details](screenshots/monitor-details.png)

## Features

- **API Monitoring:** Add and manage multiple API endpoints.
- **Automated Health Checks:** Periodically check endpoints using a scheduled monitoring engine.
- **Availability Tracking:** Identify whether monitored endpoints are operational or failing.
- **Response Time Monitoring:** Measure and record the response time of each health check.
- **Historical Records:** Store monitoring results in MongoDB for later analysis.
- **Performance Analytics:** View response-time trends through interactive charts.
- **Availability Statistics:** View successful and failed checks based on the latest 50 records.
- **Monitor Management:** Add, pause, resume, and delete monitors.
- **Automatic Dashboard Refresh:** Refresh monitoring data every 30 seconds.

## Tech Stack

| Category    | Technologies            |
| ----------- | ----------------------- |
| Frontend    | React.js, Vite          |
| Styling     | Tailwind CSS            |
| Charts      | Recharts                |
| Backend     | Node.js, Express.js     |
| Database    | MongoDB Atlas, Mongoose |
| HTTP Client | Axios                   |
| Scheduling  | node-cron               |

## Project Structure

```text
pulsecheck/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── index.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   └── server.js
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance

### 1. Clone the repository

```bash
git clone https://github.com/SajidAli156/pulsecheck.git
cd pulsecheck
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## API Endpoints

| Method | Endpoint                   | Description            |
| ------ | -------------------------- | ---------------------- |
| POST   | `/api/monitors`            | Create a monitor       |
| GET    | `/api/monitors`            | Get all monitors       |
| PUT    | `/api/monitors/:id`        | Update a monitor       |
| DELETE | `/api/monitors/:id`        | Delete a monitor       |
| GET    | `/api/monitors/:id/checks` | Get monitoring history |

## How Monitoring Works

1. Users add API endpoints through the dashboard.
2. Monitor configurations are stored in MongoDB.
3. A scheduled monitoring service identifies active monitors that are due for a health check.
4. Axios sends HTTP requests to the configured endpoints.
5. The service records the HTTP status, response time, and any encountered errors.
6. Results are stored in MongoDB and the monitor's latest status is updated.
7. The dashboard retrieves this information and displays monitoring statistics and historical response-time charts.

## Current Limitations

- Monitoring history displayed on the details page is limited to the latest 50 checks.
- The scheduler runs within the backend application process.
- Dashboard data is refreshed through periodic polling.

## Future Improvements

- Email and notification alerts for endpoint failures.
- User authentication and individual dashboards.
- Customizable monitoring intervals.
- Longer-term uptime and performance reports.
- Production deployment and scalable background job processing.

## Project Status

Core monitoring functionality and dashboard integration implemented. Further improvements and deployment are planned.
