# Quota Limited Request Management System

## Project Overview
The Quota Limited Request Management System is a full-stack web application designed to manage user requests with yearly quota restrictions.

The system provides two roles:
- **USER:** Register, log in, view available quota, submit requests and track request status.
- **ADMIN:** Manage users, assign yearly quotas, approve or reject requests, cancel approved requests and view yearly usage reports.

## Technologies Used

### Frontend
- React.js
- Vite
- React Router DOM
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Version Control: Git and GitHub

## Main Features
1. User registration and authentication.
2. Role-based access control.
3. Yearly quota management.
4. Request submission and tracking.
5. Admin approval and rejection.
6. Request cancellation.
7. Automatic quota restoration when applicable.
8. Yearly usage reports.
9. Secure password hashing and token-based authentication.

## Live Application

Frontend: https://quota-limited-request-management-fr.vercel.app

Backend API: https://quota-request-management-system.onrender.com

## GitHub Repositories

Frontend: https://github.com/AkshithaaAmmaiyappnan/Quota-Limited-Request-Management-Frontend

Backend: https://github.com/AkshithaaAmmaiyappnan/Quota-Limited-request-management-system

## Local Setup

### Frontend
```bash
git clone https://github.com/AkshithaaAmmaiyappnan/Quota-Limited-Request-Management-Frontend.git
cd Quota-Limited-Request-Management-Frontend
npm install
npm run dev
```

### Backend
```bash
git clone https://github.com/AkshithaaAmmaiyappnan/Quota-Limited-request-management-system.git
cd Quota-Limited-request-management-system
npm install
npm run dev
```

Configure the required environment variables using the backend `.env.example` file. Never commit your actual `.env` file or credentials.

## Testing
- Backend automated tests: 14 tests passed.
- Frontend production build: successful.
- User registration and login: tested.
- Admin login and quota assignment: tested.
- Request submission and approval: tested.
- Request rejection and cancellation: tested locally.

## Conclusion
The system provides a centralized platform for managing requests and yearly quotas with separate USER and ADMIN functionalities. It improves request tracking, quota monitoring and administrative control.