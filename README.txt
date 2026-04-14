UPDATED JOB CRUD API

This ZIP fixes the Postman body issue.

Included:
- backend/package.json
- backend/app.js
- backend/models/Job.js
- backend/routes/jobRoutes.js
- POSTMAN_STEPS.txt
- README.txt

Fixes:
- Supports raw JSON
- Supports x-www-form-urlencoded
- Better validation messages
- Easier Postman testing

Run:
1. cd backend
2. npm install
3. npm run dev

API:
POST   /api/jobs
GET    /api/jobs
PUT    /api/jobs/:id
DELETE /api/jobs/:id

MongoDB:
mongodb://127.0.0.1:27017/jobportal
