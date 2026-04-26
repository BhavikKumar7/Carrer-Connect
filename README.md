# Career Connect

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](link-to-build-status) [![Version](https://img.shields.io/badge/version-1.0.0-blue)](link-to-version) [![License](https://img.shields.io/badge/license-MIT-lightgrey)](LICENSE)

Career Connect is a full-stack web application designed to bridge the gap between job seekers and employers. It provides tools for job seekers to create resumes, find jobs, and receive AI-driven career guidance, while enabling employers to post jobs, manage applications, and connect with potential candidates.

---
![Project Screenshot](./screenshot.png)

---

## Why Career Connect is Useful

Career Connect simplifies the hiring process for employers and empowers job seekers with tools to enhance their job search experience. Key features include:

- **Resume Builder**: Create professional resumes with customizable templates.
- **AI Career Guidance**: Get personalized career advice powered by AI.
- **Job Search**: Find and save jobs tailored to your skills and preferences.
- **Employer Tools**: Post jobs, manage applications, and view candidate profiles.

---

## How to Get Started

### Prerequisites

#### Backend
- **Node.js** (v16 or higher)
- **npm** (v8 or higher)
- **MongoDB** (for database)
- **Redis** (for caching)

#### Frontend
- **React.js** (for building UI)
- **Tailwind CSS** (for styling)
- **DaisyUI** (for prebuilt UI components)
- **Zustand** (for state management)

#### Optional (Recommended)
- **Git** (version control)
- **Postman / Thunder Client** (API testing)
- **VS Code** (code editor)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/bhavikkumar7/career-connect.git
   ```
2. Navigate to the project directory:
   ```bash
   cd bhavikkumar7-career-connect
   ```

#### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Create a `.env` file in the `backend` directory and configure the following:
    ```
    PORT=8000
    FRONTEND_URL=your_frontend_url
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret_key
    BREVO_SMTP_HOST=smtp-relay.brevo.com
    BREVO_SMTP_PORT=587
    BREVO_SMTP_LOGIN=your_brevo_login
    BREVO_SMTP_KEY=your_brevo_smtp_key
    BREVO_SENDER_EMAIL=your_verified_sender_email
    REDIS_HOST=your_redis_host
    REDIS_PORT=15490
    REDIS_USERNAME=default
    REDIS_PASSWORD=your_redis_password
    REDIS_TLS=true
    GEMINI_API_KEY=your_gemini_api_key
    ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

#### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Create a `.env` file in the `frontend` directory and configure the following:
    ```
    VITE_API_BASE_URL=your_backend_url
    MODE=development
    ```

4. Start the frontend development server:
   ```bash
   npm run dev
   ```

### Usage

1. Open your browser and navigate to `http://localhost:3000` to access the application.
2. Sign up as a job seeker or employer to explore the features.

---

## Project Structure

### Directory Overview

```
bhavikkumar7-career-connect/
├── backend/                # Backend server (Node.js, Express)
│   ├── src/
│   │   ├── config/         # Configuration files (DB, Redis, Email)
│   │   ├── controllers/    # API controllers
│   │   ├── middleware/     # Middleware functions
│   │   ├── models/         # MongoDB models
│   │   └── routes/         # API routes
│   └── package.json        # Backend dependencies
└── frontend/               # Frontend application (React, Vite)
    ├── src/
    │   ├── components/     # Reusable UI components
    │   ├── context/        # React context for state management
    │   ├── pages/          # Application pages
    │   ├── routes/         # Route protection logic
    │   └── utils/          # Utility functions
    ├── index.html          # Entry point
    └── package.json        # Frontend dependencies
```

---

## Where Users Can Get Help

If you encounter any issues or have questions, you can:

- Check the [documentation](docs/README.md)
- Open an issue in the [GitHub Issues](https://github.com/bhavikkumar7/career-connect/issues) section
- Contact the maintainer at [email@example.com]

---

## Who Maintains and Contributes

This project is maintained by **Bhavik Kumar**. Contributions are welcome! Please follow the [contribution guidelines](docs/CONTRIBUTING.md) to get started.

### Contributors

- [Bhavik Kumar](https://github.com/bhavikkumar7)

---

## License

This project is licensed under the [MIT License](LICENSE).