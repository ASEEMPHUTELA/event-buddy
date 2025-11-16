# EventBuddy 🎉

**EventBuddy** is a modern event management platform designed to simplify organizing, discovering, and attending events. Whether you're hosting a meetup, concert, or workshop, EventBuddy helps you manage it all in one place!

## 📸 Screenshots

| Page                     | Screenshot                                                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Login Page               | ![Login](./screenshots/LOGIN%20PAGE.jpeg)                                                                              |
| User Registration        | ![Register](./screenshots/REGISTER%20PAGE%20WHERE%20USER%20CAN%20REGISTER.jpeg)                                        |
| User View                | ![User View](./screenshots/A%20NORMAL%20USER%20VIEW.jpeg)                                                              |
| Event Registration       | ![Event Registration](./screenshots/USER%20CAN%20REGISTER%20IN%20AN%20EVENT.jpeg)                                      |
| Ticket QR Code           | ![Ticket](./screenshots/A%20TICKET%20IS%20GENERATED%20WHEN%20A%20USER%20REGISTERS%20IN%20AN%20EVENT.jpeg)              |
| Admin Dashboard          | ![Admin Dashboard](./screenshots/ADMIN%20VIEW%20WHO%20HAVE%20ACCES%20TO%20ADMIN%20DASHBOARD.jpeg)                      |
| Admin - Add Event        | ![Add Event](./screenshots/ADDING%20AN%20EVENT%20FROM%20ADMIN%20ID.jpeg)                                               |
| Admin - Event Management | ![Manage Events](./screenshots/ADMIN%20CAN%20DELETE%20AND%20ADD%20AN%20NEW%20EVENT.jpeg)                               |
| Admin - Registrations    | ![Admin Registrations](./screenshots/ADMIN%20CAN%20SEE%20WHICH%20USERS%20HAVE%20REGISTERED%20FOR%20WHICH%20EVENT.jpeg) |
| Users Database           | ![Users DB](./screenshots/USERS%20DATABASE.jpeg)                                                                       |
| Events Database          | ![Events DB](./screenshots/EVENT%20DATABSE.jpeg)                                                                       |
| Registrations Database   | ![Registrations DB](./screenshots/REGISTRATION%20DATABSE.jpeg)                                                         |

---

## ✨ Features

- **Create & Manage Events**: Easily set up events with details like date, location, and tickets.
- **User Registrations**: Secure sign-up and RSVP functionality.
- **Admin Dashboard**: Manage events, users, and analytics (for organizers).
- **Home Page**: Display upcoming events.
- **Event Detail Page**: View detailed event info and register.
- **Register Page**: Submit registration form and show QR code.
- **Admin Dashboard**: Manage (CRUD) events and view attendees.

## 🛠️ Technologies Used

- **Frontend**: React.js
- **Backend**: Node.js (Express)
- **Database**: PostgreSQL
- **Authentication**: JWT

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL

### Installation

1. **Clone the repository**:

   ```
   git clone https://github.com/ASEEMPHUTELA/event-buddy.git
   cd event-buddy
   ```

2. **Install dependencies**:

   ```
   cd server
   npm install
   cd client
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file and add values according to .env.example

4. **Run the application**:
   ```
   npm run dev    # for frontend
   npm run start  # for backend
   ```

## 📂 Project Structure

```
eventbuddy/
├── client/ # React frontend
├── server/ # Node.js backend
├── screenshots/ # Images for README/report
└── README.md
```

---

## 🌍 API Endpoints

### Auth

| Endpoint       | Method | Description                | Access |
| -------------- | ------ | -------------------------- | ------ |
| /auth/register | POST   | Register a new user        | Public |
| /auth/login    | POST   | Login and return JWT token | Public |

### Events

| Endpoint    | Method | Description               | Access |
| ----------- | ------ | ------------------------- | ------ |
| /events     | GET    | Fetch all events          | Public |
| /events/:id | GET    | Get details of an event   | Public |
| /events     | POST   | Create event (Admin-only) | Admin  |
| /events/:id | PUT    | Edit event (Admin-only)   | Admin  |
| /events/:id | DELETE | Delete event (Admin-only) | Admin  |

### Registration

| Endpoint    | Method | Description                  | Access |
| ----------- | ------ | ---------------------------- | ------ |
| /register   | POST   | Register for event + QR code | User   |
| /ticket/:id | GET    | Get registration QR code     | User   |

### Admin

| Endpoint             | Method | Description            | Access |
| -------------------- | ------ | ---------------------- | ------ |
| /admin/registrations | GET    | View all registrations | Admin  |

---
