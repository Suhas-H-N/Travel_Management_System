# Travel Management System

A full-stack travel booking and administration platform built with React and Node.js. It provides package discovery, transport and hotel search, booking management, Razorpay payments, authentication, and an admin analytics dashboard.

## Features

### Travelers
- Register, log in, log out, refresh sessions, and recover passwords
- Search flights, trains, buses, hotels, and travel packages
- View popular destinations and curated featured packages
- Create bookings and track their status
- Cancel existing bookings
- Initiate and verify Razorpay payments
- View and manage user profiles
- Submit and read reviews

### Administrators
- Monitor booking, revenue, and platform analytics
- View all users and bookings
- Update user roles
- Generate revenue reports
- Create, update, and deactivate travel packages
- Manage transport and hotel inventory

### Platform
- JWT-based authentication with access and refresh tokens
- Role-based authorization for users, agents, and administrators
- Password hashing with bcrypt
- Protected REST API routes
- MongoDB data models with Mongoose
- Google OAuth support
- Cloudinary integration for media storage
- PDF and QR code support
- Helmet, CORS, compression, request logging, and rate limiting

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React 18, React Router, Redux Toolkit, Material UI, React Query, Axios, Formik, Yup, Recharts |
| Backend | Node.js, Express 4 |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, bcryptjs, Passport Google OAuth |
| Payments | Razorpay |
| Media | Cloudinary, Multer |
| Communications | Nodemailer, SendGrid SMTP |
| Documents | PDFMake, QRCode |
| Testing | Jest, Supertest |
| Development | Nodemon, Create React App |

## Project Structure

```text
Travel_Management_System/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── features/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── theme/
│   │   ├── App.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
├── LICENSE
└── README.md
```

## Architecture

```text
React Client
    │
    │ REST API requests
    ▼
Express Application
    ├── Authentication and authorization middleware
    ├── Route controllers
    ├── Booking and payment services
    └── Mongoose data access
    │
    ├── MongoDB
    ├── Razorpay
    ├── Google OAuth
    ├── Cloudinary
    └── SendGrid / Nodemailer
```

The backend exposes an HTTP API under `/api`. The frontend communicates with it through Axios and includes protected routes for authenticated features.

## Prerequisites

- Node.js 18 or newer
- npm 9 or newer
- MongoDB instance or MongoDB Atlas cluster
- Razorpay test credentials
- Optional Cloudinary, Google OAuth, and SendGrid credentials

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Suhas-H-N/Travel_Management_System.git
cd Travel_Management_System
```

### 2. Configure the backend

```bash
cd backend
npm install
cp .env.example .env
```

Update `backend/.env` with your own values:

```dotenv
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/tms_db

JWT_ACCESS_SECRET=replace_with_a_long_random_secret
JWT_REFRESH_SECRET=replace_with_another_long_random_secret
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=30d

RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

SENDGRID_API_KEY=SG.xxxxxxxxxxxx
EMAIL_FROM=noreply@example.com
EMAIL_FROM_NAME=Travel Management System

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
FRONTEND_URL=http://localhost:3000
```

Start the backend:

```bash
npm run dev
```

The API listens on `http://localhost:5000` by default. The health endpoint is available at:

```text
GET http://localhost:5000/health
```

To populate the database with initial data:

```bash
npm run seed
```

### 3. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

Update `frontend/.env` if needed:

```dotenv
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
```

Start the frontend:

```bash
npm start
```

Open `http://localhost:3000`.

## API Overview

### Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a user |
| POST | `/api/auth/login` | Public | Log in |
| POST | `/api/auth/logout` | Protected | Log out |
| POST | `/api/auth/refresh` | Public | Refresh an access token |
| POST | `/api/auth/forgot-password` | Public | Request a password reset |

### Search

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/search/transport` | Public | Search transport options |
| GET | `/api/search/hotels` | Public | Search hotels |
| GET | `/api/search/packages` | Public | Search travel packages |
| GET | `/api/search/destinations` | Public | Get popular destinations |

### Bookings and Payments

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/bookings` | Protected | Create a booking |
| GET | `/api/bookings` | Protected | Get the current user's bookings |
| GET | `/api/bookings/:id` | Protected | Get booking details |
| PUT | `/api/bookings/:id/cancel` | Protected | Cancel a booking |
| POST | `/api/payments/initiate` | Protected | Initiate a payment |
| POST | `/api/payments/verify` | Protected | Verify a payment |
| GET | `/api/payments/:id` | Protected | Get payment details |

### Resources and Administration

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/api/packages` | Public | List active packages |
| GET | `/api/packages/featured` | Public | List featured packages |
| GET | `/api/packages/:id` | Public | Get package details |
| POST | `/api/packages` | Admin or agent | Create a package |
| PUT | `/api/packages/:id` | Admin or agent | Update a package |
| DELETE | `/api/packages/:id` | Admin | Deactivate a package |
| GET | `/api/admin/analytics` | Admin | Get dashboard analytics |
| GET | `/api/admin/users` | Admin | List users |
| PUT | `/api/admin/users/:id/role` | Admin | Update a user's role |
| GET | `/api/admin/bookings` | Admin | List all bookings |
| GET | `/api/admin/reports/revenue` | Admin | Generate a revenue report |

Additional transport, hotel, user, and review routes are mounted under `/api/transports`, `/api/hotels`, `/api/users`, and `/api/reviews`.

## Testing

Run the backend test suite:

```bash
cd backend
npm test
```

Jest is configured to generate coverage reports. The test command is:

```bash
npm test -- --coverage
```

To run the frontend test runner:

```bash
cd frontend
npm test
```

## Scripts

### Backend

| Command | Description |
|---|---|
| `npm start` | Start the API server |
| `npm run dev` | Start with Nodemon |
| `npm run seed` | Seed the database |
| `npm test` | Run Jest tests with coverage |

### Frontend

| Command | Description |
|---|---|
| `npm start` | Start the React development server |
| `npm run build` | Create a production build |
| `npm test` | Run React tests |

## Environment and Security

- Never commit `.env` files or real API secrets.
- Use strong, separate JWT secrets for access and refresh tokens.
- Restrict MongoDB network access and database credentials.
- Use Razorpay test keys during development.
- Configure CORS using `FRONTEND_URL`.
- Review third-party OAuth callback URLs when deploying.

## Deployment Checklist

1. Set `NODE_ENV=production` and production environment variables.
2. Build the frontend with `npm run build`.
3. Deploy the frontend and backend to compatible hosting services.
4. Replace local URLs with public HTTPS URLs.
5. Add the production MongoDB IP or network rule.
6. Configure Razorpay, Cloudinary, email, and Google OAuth for production domains.
7. Verify `/health`, authentication, bookings, and payment flows.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make focused changes with appropriate tests.
4. Commit and push the branch.
5. Open a pull request with a clear summary and testing details.

## License

This project is distributed under the terms of the [MIT License](LICENSE).

## Author

**Suhas H N**

- GitHub: [@Suhas-H-N](https://github.com/Suhas-H-N)
- Repository: [Travel_Management_System](https://github.com/Suhas-H-N/Travel_Management_System)
