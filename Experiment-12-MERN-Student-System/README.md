# Experiment 12: Student Management System Using MERN, Docker and Render

## Aim
To develop a Student Management System using MongoDB, Express.js, React.js and Node.js, and containerize the application using Docker.

## Technologies Used
- MongoDB
- Express.js
- React.js
- Node.js
- Axios
- Docker and Docker Compose
- VS Code

## Features
- Add student records
- Display all student records
- Update student details
- Delete student records

## Execution Steps
1. Created the backend using Node.js and Express.js.
2. Connected MongoDB using Mongoose.
3. Created REST API routes for CRUD operations.
4. Developed the frontend using React.js and Axios.
5. Tested Add, Display, Update and Delete operations.
6. Created Dockerfiles for frontend and backend.
7. Configured MongoDB, backend and frontend using Docker Compose.
8. Built and started all containers using `docker compose up --build`.
9. Verified the application at `http://localhost:5173`.
10. Verified all three containers using `docker compose ps`.

## Result
Successfully developed and tested a MERN-based Student Management System with CRUD functionality and Docker containerization.

## Cloud Deployment
- Database hosted on MongoDB Atlas.
- Backend deployed on Render as a Web Service.
- Frontend deployed on Render as a Static Site.
- Configured VITE_API_URL for frontend-backend communication.
- Verified live Add, Read, Update and Delete operations.
- Verified data persistence after refreshing the deployed application.