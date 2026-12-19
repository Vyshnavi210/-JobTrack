JobTrack – Job Application Tracking System

JobTrack is a MERN-stack web application designed to help users organize, track, and manage their job applications through a centralized dashboard.

It allows users to maintain application details, monitor recruitment progress, and view statistics across different application statuses.

Features

* Dashboard: View total applications and status-wise statistics.
* Add Applications: Record company name, job position, location, salary, job link, and notes.
* View Applications: Display saved job applications.
* Update Applications: Edit existing application details and statuses.
* Delete Applications: Remove applications that are no longer required.
* Search: Find applications using the available search functionality.
* Filter: Filter applications based on their recruitment status.
* Status Tracking: Track applications through Applied, Interview, Selected, and Rejected stages.
* Database Persistence: Store application records in MongoDB.

Technology Stack

Frontend

* React.js
* Vite
* JavaScript
* HTML5
* CSS3
* Axios
* React Hooks

Backend

* Node.js
* Express.js
* REST API
* Mongoose

Database

* MongoDB Atlas

Project Structure

JobTrack/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── index.js
│   ├── .env
│   └── package.json
│
├── .gitignore
└── README.md

Installation and Setup

Prerequisites

* Node.js (v18 or later recommended)
* npm
* MongoDB Atlas account or a local MongoDB instance

1. Clone the Repository

git clone <YOUR_GITHUB_REPOSITORY_URL>
cd JobTrack

2. Install Backend Dependencies

cd server
npm install

3. Configure Environment Variables

Create a .env file inside the server directory.

Add the following configuration:

PORT=5001
MONGODB_URI=your_mongodb_connection_string

Replace the placeholder with your MongoDB connection string. Never upload your actual .env file or database credentials to GitHub.

4. Start the Backend

From the server directory, run:

npm run dev

The backend runs at:

http://localhost:5001

5. Install Frontend Dependencies

Open another terminal:

cd JobTrack/client
npm install

6. Start the Frontend

npm run dev

Open the local URL displayed by Vite in your browser.

API Endpoints

Base URL:

http://localhost:5001/api

Method	Endpoint	Description
GET	/jobs	Retrieve all job applications
GET	/jobs/stats	Retrieve dashboard statistics
GET	/jobs/:id	Retrieve a specific application
POST	/jobs	Add a new application
PUT	/jobs/:id	Update an application
PATCH	/jobs/:id	Partially update an application
DELETE	/jobs/:id	Delete an application

Application Statuses

JobTrack supports four application statuses:

1. Applied
2. Interview
3. Selected
4. Rejected

The dashboard provides an overview of applications across these statuses.

Future Enhancements

* User authentication and authorization
* Email notifications for interview reminders
* Application deadline reminders
* Advanced analytics and visual reports
* Resume management and job recommendations

License

MIT License
## AI-Assisted Development – Code0

Code0 VS Code Extension was used during the development
of JobTrack to assist with development and debugging.

### Development Activities

1. Project Understanding
   - Used Code0 to understand the project structure.
   - Independently verified the existing frontend and backend files.

2. Frontend Development
   - Used Code0 to assist with React component development.
   - Verified the application by running the frontend.

3. Backend API Development
   - Used Code0 to assist with REST API implementation.
   - Independently tested API endpoints.

4. Database Integration
   - Used Code0 to assist with MongoDB integration.
   - Verified database connectivity and data persistence.

5. Debugging and Validation
   - Used Code0 to assist with identifying development errors.
   - Tested the application and verified the fixes.

Note: The activities above should be retained only where they
accurately describe your actual Code0 usage.
