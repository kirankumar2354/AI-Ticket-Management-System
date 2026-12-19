# AI Ticket Management System

An AI-powered ticket management and customer support web application built using Django, React, MySQL and Gemini AI.

## Project Overview

The AI Ticket Management System helps manage customer support requests through a role-based platform. Customers can create and track tickets, agents can manage assigned tickets, and administrators can manage users and all tickets.

Gemini AI is integrated to generate suggested replies for support tickets.

## Technologies Used

### Backend
- Python
- Django
- Django REST Framework
- MySQL
- JWT Authentication
- Gemini AI

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- Vite

## Main Features

### Authentication
- User registration and login
- JWT-based authentication
- Role-based access control
- Password reset functionality

### Admin
- View dashboard statistics
- View and manage all tickets
- Assign tickets to agents
- Update ticket status
- Create, view, edit and delete users
- Manage FAQs
- Generate AI replies

### Agent
- View assigned tickets
- Update ticket status
- View ticket details
- Generate AI replies
- Create tickets

### Customer
- Create support tickets
- View personal tickets
- Track ticket status
- View FAQs

### Ticket Management
- Automatic ticket numbers (TECH-001, BILL-001, GEN-001)
- Search tickets
- Filter by category and status
- Sort tickets
- Pagination
- Dashboard statistics

### AI Integration
- Gemini AI integration
- AI-generated ticket reply suggestions

## Project Structure

```text
AI_Ticket_System/
│
├── accounts/
├── tickets/
├── faqs/
├── tms_backend/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
├── manage.py
├── .env
└── README.md
```

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/kirankumar2354/AI-Ticket-Management-System.git
cd AI-Ticket-Management-System
```

### 2. Backend Setup

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Install the backend dependencies used by the project and configure the MySQL database.

Create a `.env` file in the project root and configure the required environment variables, including:

- Django secret key
- MySQL database settings
- Gemini API key

Do not upload your `.env` file or API keys to GitHub.

Run database migrations:

```bash
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

Backend URL: http://https://sixth-kick-continuity-consecutive.trycloudflare.com/

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173/

## GitHub Repository

https://github.com/kirankumar2354/AI-Ticket-Management-System

## Author

Kiran Kumar

B.Tech Mechanical Engineering Graduate | Full Stack Python Developer