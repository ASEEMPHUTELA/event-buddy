# EventBuddy 🎉

**EventBuddy** is a modern event management platform designed to simplify organizing, discovering, and attending events. Whether you're hosting a meetup, concert, or workshop, EventBuddy helps you manage it all in one place!

## 📸 Screenshots
| Page                  | Screenshot                                |
|-----------------------|-------------------------------------------|
| Login Page            | ![](./screenshots/LOGIN%20PAGE.jpeg)      |
| User Registration     | ![](./screenshots/USER%20CAN%20REGIST...jpeg) |
| Event Database        | ![](./screenshots/EVENT%20DATABASE.jpeg)  |
| ...                   | ...                                       |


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
   git clone https://gitlab.com/Chaitanya_Aggarwal/eventbuddy.git
   cd eventbuddy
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
├── client/          # Frontend code
├── server/          # Backend code
└── README.md
```

## 🌍 API Endpoints

### **Auth**
---
| Endpoint               | Method | Description                          | Access  |
|------------------------|--------|--------------------------------------|---------|
| `/auth/register`       | POST   | Register a new user                  | Public  |
| `/auth/login`          | POST   | Login and return JWT token           | Public  |


### **Events**
---
| Endpoint               | Method | Description                          | Access  |
|------------------------|--------|--------------------------------------|---------|
| `/events`              | GET    | Fetch all publicly listed events     | Public  |
| `/events/:id`          | GET    | Get details of a specific event      | Public  |
| `/events`              | POST   | Create a new event (Admin-only)      | Admin   |
| `/events/:id`          | PUT    | Edit an existing event (Admin-only)  | Admin   |
| `/events/:id`          | DELETE | Delete an event (Admin-only)         | Admin   |


### **Registration**
--- 
| Endpoint               | Method | Description                          | Access  |
|------------------------|--------|--------------------------------------|---------|
| `/register`            | POST   | Register for an event (generates QR) | User    |
| `/ticket/:id`          | GET    | Fetch registration QR code           | User    |


### **Admin**
---
| Endpoint               | Method | Description                          | Access  |
|------------------------|--------|--------------------------------------|---------|
| `/admin/registrations` | GET    | View all event registrations         | Admin   |



