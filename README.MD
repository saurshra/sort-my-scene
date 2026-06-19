# EventBook - Hiring Assignment

An event booking platform built using Node.js, Express.js, MongoDB, and React. The application allows users to view events, reserve seats, and complete bookings while preventing double bookings through a reservation locking mechanism.

## Features

### User Features

- View available events
- Select and reserve seats
- Confirm bookings
- Seats are reserved for a limited duration
- Reservation expiry is tracked using an expiration timestamp
- Real-time seat availability updates

### Backend Features

- RESTful API architecture
- MongoDB database integration
- Seat reservation locking mechanism
- Reservation expiration management
- Error handling and validation
- MVC architecture

## Tech Stack

### Frontend

- React.js
- React Router
- Axios
- Tailwind CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

## Reservation Flow

1.  User selects seats for an event.
2.  Selected seats are reserved for 10 minutes.
3.  A reservation record is created with 10 minutes of expiration time.
4.  If payment/booking is completed:
    - Seats become booked.

5.  If reservation expires:
    - Reservation status changes to expired.
    - Seats become available again for other users.

## API Endpoints

### Register

POST /auth/register

Request Body:

{
"name":"xyz",
"email":"xyz@gmail.com",
"password":"123456",
}

### Login

POST /auth/login

Request Body:

{
"email":"xyz@gmail.com",
"password":"123456"
}

### Get User

GET /auth/me -User Information

### Logout

POST /auth/logout

Request Body:

{

}

### Events

GET /events -Returns all available events.
GET /events/:id -Return details of events

### Reserve Seats

POST /reserve

Request Body:

{
"eventId": "event_id",
"seatNumbers": ["A1", "A2"]
}

### Confirm Booking

POST /bookings

Request Body:

{
"reservationId": "reservation_id"
}

## Installation

### 1. Clone Repository

```bash
git clone <https://github.com/saurshra/sort-my-scene>
cd sort-my-scene
```

### 2. Setup Environment Variables

#### Backend (.env)

Create a `.env` file inside the **backend** directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=supersecretkey
```

#### Frontend (.env)

Create a `.env` file inside the **frontend** directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Seed Database

```bash
npm run seed
```

**This command will:**

- Create sample events
- Generate seats for each event
- Populate the database with test data

### 5. Start Backend Server

```bash
npm run dev
```

### 6. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 7. Start Frontend

```bash
npm run dev
```

### 8. Open Application

Visit:

```text
http://localhost:5173
```

## Developer

**Saurabh Mishra**

```

```
