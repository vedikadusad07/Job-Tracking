JobTrack – Job Application Tracking System

1. Project Description

JobTrack is a MERN stack-based web application designed to help students and job seekers manage and track their job and internship applications in one place.

It provides a centralized platform where users can record application details, monitor application statuses, and organize their job search journey efficiently.

 2. Features

- Dashboard: View an overview of all job applications.
- Application Management: Add, view, edit, and delete job applications.
- Application Status Tracking: Track applications based on Applied, Interview, Offer, and Rejected statuses.
- Application Details: Store company name, job role, location, application date, job link, and notes.
- Search and Filtering: Find and organize applications.
- Date Selection: Select the date on which an application was submitted.
- Responsive UI: User-friendly interface for managing applications.

 3. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database |
| Express.js | Backend framework |
| React.js | Frontend development |
| Node.js | Server-side runtime |
| Vite | Frontend development server |
| Mongoose | MongoDB object modelling |
| CSS | Application styling |
| Git & GitHub | Version control |

 4. Project Architecture

The application follows a client-server architecture.

- Frontend: React.js handles the user interface and user interactions.
- Backend: Node.js and Express.js handle API requests and application logic.
- Database: MongoDB stores job application information.
- Communication: The frontend communicates with the backend through REST APIs.

5. Project Folder Structure


JobTracking/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── init/
│   ├── applicationData.js
│   └── index.js
│
├── models/
│   └── listing.js
│
├── app.js
├── package.json
├── package-lock.json
└── .gitignore


 6. Installation and Setup

Prerequisites

- Node.js
- MongoDB
- npm
- Git

Step 1: Clone the Repository

bash
git clone https://github.com/vedikadusad07/Job-Tracking.git


Step 2: Navigate to the Project

bash
cd Job-Tracking


Step 3: Install Backend Dependencies

bash
npm install


Step 4: Install Frontend Dependencies

bash
cd client
npm install


Step 5: Start the Backend Server

Open a terminal in the main JobTracking folder:

bash
node app.js


Step 6: Start the Frontend

Open another terminal:

bash
cd client
npm run dev


Step 7: Open the Application

Visit:


http://localhost:5173


Make sure MongoDB is running and the database connection is configured correctly before starting the application.

7. Screenshots

Screenshots of the following application pages will be added:

- Dashboard
- Add New Application
- All Applications
- Edit Application

8. AI Development Experience – Code0

Code0 VS Code Extension was used as an AI-assisted development tool during the development process.

It helps developers understand project structure, plan changes, debug code, and improve development workflows.

Development Activities Using Code0

Document the following activities after performing and verifying them with Code0:

1. Project Understanding: Used Code0 to understand the existing project structure and identify important frontend and backend files.

2. Frontend Development: Used Code0 to assist with React component development and UI improvements. Independently checked the application in the browser.

3. Backend Development: Used Code0 to understand and improve Express.js API functionality. Verified API responses and database operations.

4. Debugging: Used Code0 to investigate errors and identify possible solutions. Tested the fixes independently.

5. Code Review: Used Code0 to review code structure and readability. Verified the suggested changes before accepting them.

9. Testing and Validation

The application should be tested for the following workflows:

- Adding a new job application.
- Viewing saved applications.
- Editing application information.
- Deleting an application.
- Updating application status.
- Validating required form fields.
- Checking database operations and API responses.

10. Future Enhancements

- User authentication and authorization.
- Email notifications for interview reminders.
- Application deadline reminders.
- Advanced analytics and application statistics.
- Export application records.

11. GitHub Repository

Repository: https://github.com/vedikadusad07/Job-Tracking

Developer: Vedika Dusad

Project: JobTrack – Job Application Tracking System

Technology Stack: MongoDB, Express.js, React.js, Node.js