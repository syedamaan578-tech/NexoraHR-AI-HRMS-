# NexoraHR

NexoraHR is a frontend prototype of an HR management system. It demonstrates employee management, attendance, leave requests, payroll views, performance reviews, analytics, recruitment, onboarding, training, and an in-app rule-based HR assistant.

## Current implementation

- HTML5 for page structure
- CSS3 for styling and responsive layouts
- JavaScript for frontend interactions and demo data
- Chart.js for charts (loaded from its CDN)
- Browser `localStorage` for demo persistence

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Keep an internet connection available for the Chart.js CDN dependency.

No build step is required.

## Important limitations

This is currently a **frontend demonstration**, not a production HR system. Data is stored in the browser and is not shared between users or devices. Authentication and role visibility are demo-only and are not secure server-side authentication. Payroll, insurance, and analytics use demonstration data/logic. Do not enter real employee, salary, identity, or other confidential information.

## Planned backend work

A future version can add a Python backend (for example Flask), a MySQL database, server-side authentication and authorization, validated APIs, and tested business logic. Those components are not included in this frontend-only version.
