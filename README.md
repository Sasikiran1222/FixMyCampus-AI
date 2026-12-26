
# FixMyCampus AI

An AI-powered campus complaint management system built
using the MERN stack. It helps students report campus
issues and enables administrators to manage, prioritize,
assign and resolve complaints efficiently.

## Project Overview

Traditional campus complaint management often involves
manual communication, delayed responses and limited
tracking.

FixMyCampus AI provides a centralized digital platform
that uses Google Gemini AI to classify complaints,
identify priorities and generate complaint summaries.

## Features

### Student Portal

- Student registration and login
- JWT-based authentication
- Submit complaints with optional images
- AI-powered complaint classification
- Automatic priority detection
- Automatic department assignment
- Track complaint status
- In-app notifications
- Email notifications
- Submit feedback and ratings
- Responsive student dashboard

### Admin Portal

- Secure admin login
- Complaint management dashboard
- View all student complaints
- Search and filter complaints
- Assign complaints to departments
- Update complaint status
- View registered students
- Complaint analytics and charts
- Student feedback and rating analysis

### AI Features

- Automatic complaint categorization
- Complaint priority prediction
- AI-generated complaint summaries
- Department recommendations and assignment

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Tailwind CSS | User interface styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JWT | Authentication |
| bcrypt.js | Password hashing |
| Google Gemini AI | Complaint analysis |
| Cloudinary | Image storage |
| Resend | Email notifications |
| Axios | API integration |
| Recharts | Data visualization |
| Lucide React | UI icons |
| React Router | Page navigation |

## System Architecture

```mermaid
flowchart TD
    A[Student] --> B[React Frontend]
    C[Admin] --> B
    B --> D[Express REST API]
    D --> E[JWT Authentication]
    D --> F[(MongoDB)]
    D --> G[Google Gemini AI]
    D --> H[Cloudinary]
    D --> I[Resend Email Service]
    D --> J[Notification Service]
    J --> F
```

## Complaint Workflow

1. Student registers and logs into the platform.
2. Student submits a campus complaint.
3. Gemini AI analyzes the complaint.
4. The system identifies its category and priority.
5. The complaint is assigned to a department.
6. Complaint details are stored in MongoDB.
7. Admin reviews and updates the complaint status.
8. Student receives status update notifications.
9. Student submits feedback after resolution.
10. Admin monitors complaint analytics and ratings.

## Project Structure

```text
FixMyCampus-AI/
|
|-- backend/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- services/
|   |-- scripts/
|   |-- .env.example
|   |-- .gitignore
|   |-- server.js
|   |-- package.json
|
|-- frontend/
|   |-- src/
|   |   |-- assets/
|   |   |-- components/
|   |   |-- context/
|   |   |-- layouts/
|   |   |-- pages/
|   |   |   |-- public/
|   |   |   |-- student/
|   |   |   |-- admin/
|   |   |-- services/
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |-- .env.example
|   |-- .gitignore
|   |-- package.json
|
|-- .gitignore
|-- README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB
- Git
- Google Gemini API key
- Cloudinary account
- Resend account

### 1. Clone the Repository

```bash
git clone https://github.com/Sasikiran1222/FixMyCampus-AI.git
cd FixMyCampus-AI
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

```env
PORT=5015
MONGO_URI=mongodb://127.0.0.1:27017/fixmycampus
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
RESEND_API_KEY=your_resend_api_key
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Ensure MongoDB is running.

Create the admin account:

```bash
node scripts/createAdmin.js
```

Start the backend:

```bash
npm run dev
```

Backend URL:

http://localhost:5015

### 3. Frontend Setup

Open another terminal from the project root.

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5015/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register student |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Get user profile |

### Complaints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/complaints | Submit complaint |
| GET | /api/complaints/my | Get student complaints |
| GET | /api/complaints/all | Get all complaints |
| PATCH | /api/complaints/:id/status | Update status |
| PATCH | /api/complaints/:id/department | Assign department |
| GET | /api/complaints/analytics | Get analytics |

### Notifications

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/notifications | Get notifications |
| PATCH | /api/notifications/:id/read | Mark as read |
| PATCH | /api/notifications/read-all | Mark all as read |

### Feedback

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/feedback | Submit feedback |
| GET | /api/feedback/my | Get student feedback |
| GET | /api/feedback/all | Get all feedback |

### Admin

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/admin/students | Get registered students |

## Database Collections

- Users
- Complaints
- Notifications
- Feedbacks

## Security Features

- JWT-based authentication
- Password hashing using bcrypt
- Role-based access control
- Protected API routes
- Environment variable configuration
- Image upload validation

## Email Configuration

Resend is used for email notifications.
A verified sending domain may be required to send
emails to arbitrary student email addresses.

## Screenshots

Application screenshots will be added after testing.

- Landing Page
- Student Dashboard
- Submit Complaint
- Admin Dashboard
- Manage Complaints
- Analytics Dashboard
- Feedback and Ratings

## Future Enhancements

- Real-time notifications using WebSockets
- Dedicated department staff accounts
- Complaint resolution deadline tracking
- Multilingual complaint submission
- AI chatbot assistance
- Exportable complaint reports
- Mobile application

## Deployment

Deployment is planned for a future release.

## Learning Outcomes

Through this project, I gained practical experience in:

- MERN stack application development
- REST API design and integration
- Authentication and authorization
- MongoDB database modeling
- Generative AI API integration
- Cloud-based image storage
- Email notification services
- Responsive frontend development
- Data visualization

## Developer

**Kondapavuluri Sasi Kiran**

B.Tech - Computer Science and Engineering

Lakireddy Bali Reddy College of Engineering

GitHub: https://github.com/Sasikiran1222

## Acknowledgements

- Google Gemini AI
- MongoDB
- Cloudinary
- Resend
- React.js
- Node.js
- Express.js
- Tailwind CSS

---

## 🚀 Live Demo

- **Frontend:** [FixMyCampus AI](https://fix-my-campus-ai.vercel.app)
- **Backend:** [Render API](https://fixmycampus-ai.onrender.com)
- **GitHub:** [Source Code](https://github.com/Sasikiran1222/FixMyCampus-AI)

## 🌐 Deployment

| Component | Platform |
|-----------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| AI Integration | Google Gemini |
| Image Storage | Cloudinary |
| Email Service | Resend |

> The backend is hosted on Render's free tier.
> The first request may take longer due to cold start.

FixMyCampus AI - Making campus complaint management
smarter, simpler and more transparent.


