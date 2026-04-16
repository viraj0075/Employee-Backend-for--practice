# Employee Management System (Backend)

This is a backend REST API for managing employee records, built with **Node.js**, **Express.js**, and **PostgreSQL**.

## Features

- **Store Employee Data:** Records include `name`, `email`, `age`, `role`, and `salary`.
- **CRUD Operations:** Create, Read, Update, and Delete employees.
- **Data Status Check:** Provides meaningful error messages seamlessly using native API error and API response classes.
- **Database Initialization:** Automatically runs setup routines to create databases, tables (`employee_details`), and specific roles on connection.

## Technologies Used

- **Node.js** & **Express.js** : Server ecosystem and routing.
- **PostgreSQL** : Database.
- **pg** : Node-Postgres client for database communication.
- **cors** & **body-parser** : Request handling and networking middleware.
- **dotenv** : Environment variable management.

## Prerequisites

- Have [Node.js](https://nodejs.org/) installed along with `npm`.
- Have a running [PostgreSQL](https://www.postgresql.org/) database.

## Installation & Setup

1. **Clone the repository.**
2. **Navigate to the Backend directory:**
   ```bash
   cd Backend
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Set up Environment Variables:**
   Create a `.env` file in the `Backend` directory and define the following variables:
   ```env
   PG_USER=your_postgres_username
   PG_PASSWORD=your_postgres_password
   PG_HOST=localhost
   PG_PORT=5432
   PG_DATABSE=your_database_name
   ```
   *(Note: Ensure you use `PG_DATABSE` as spelt exactly here to match the internal configuration.)*

5. **Start the application:**
   You can run in development mode with Nodemon:
   ```bash
   npm run server
   ```
   Or standard node execution:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:4000/`.

## API Endpoints

### Base API URL
`http://localhost:4000/api/employee`

| Method   | Endpoint      | Description             |
|----------|---------------|-------------------------|
| `GET`    | `/`           | Retrieve all employees  |
| `GET`    | `/:id`        | Get an employee by ID   |
| `POST`   | `/`           | Create a new employee   |
| `PUT`    | `/:id`        | Update an employee      |
| `DELETE` | `/:id`        | Delete an employee      |

#### Sample Request Body (for `POST` and `PUT`):
```json
{
  "name": "Jane Doe",
  "email": "jane.doe@example.com",
  "age": 28,
  "role": "Developer",
  "salary": 75000
}
```

## Project Structure (Backend)

```text
Backend/
├── controllers/          # Request handlers
│   └── employeeController.js
├── routes/               # API endpoint configurations
│   └── employeeRoutes.js
├── utils/                # Utility and helper functions
│   ├── apiError.js
│   ├── apiResponse.js
│   ├── connectDB.js      # DB connection logic
│   └── sqlQueries.js     # Prepared SQL queries
├── .env                  # Environment Variables
├── package.json
└── server.js             # Entry point
```
