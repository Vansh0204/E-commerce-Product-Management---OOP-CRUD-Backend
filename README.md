# E-commerce Product Management - OOP CRUD Backend

A professional-grade CRUD backend for an E-commerce system, built using Node.js, Express, and Object-Oriented Programming (OOP) principles.

## Features
- **OOP Architecture**: Modular design separating concerns using Controllers, Services, and Repositories.
- **Base Components**: Extensible `BaseRepository`, `BaseService`, and `BaseController` classes to minimize code duplication and maintain consistency.
- **Advanced Querying**:
  - **Search**: Case-insensitive search across product names and descriptions.
  - **Filtering**: Dynamic field filtering (e.g., filter by `category`, `brand`, etc.).
  - **Sorting**: Flexible sorting on any field (e.g., `?sort=price:desc`).
  - **Pagination**: Standard pagination with `page` and `limit` controls and result metadata.
- **Bonus - Authentication**: Secure JWT-based authentication protecting admin-level operations (Create, Update, Delete).
- **Comprehensive Error Handling**: Standardized `ApiError` system and global error middleware for consistent responses.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Security**: Helmet, CORS, bcryptjs, jsonwebtoken
- **Logging**: Morgan
- **Environment**: Dotenv

## File Structure
```text
src/
├── controllers/        # Express handlers (Extends BaseController)
├── services/           # Business logic & Validation (Extends BaseService)
├── repositories/       # Data Access (Extends BaseRepository)
├── models/             # Data structure & static validation
├── core/               # ApiError and ApiResponse utility classes
├── middleware/         # Auth and Error Handling middlewares
├── routes/             # Route configurations
├── app.js              # Express app initialization
└── server.js           # Main Entry Point
```

## Setup Instructions

### Prerequisites
- Node.js (Latest LTS recommended)

### Installation
1. Clone/download the project.
2. Run `npm install` to install dependencies.
3. Configure your `.env` file (a default one is provided).

### Running the Application
```bash
# Start in development mode (auto-reload)
npm run dev

# Start in production mode
npm start
```

## API Documentation

### Authentication
- `POST /api/v1/auth/register`: Create a new account.
- `POST /api/v1/auth/login`: Authenticate and receive a JWT token.

### Products
- `GET /api/v1/products`: List products.
  - Query Params: `search`, `page`, `limit`, `sort`, or any field (e.g., `category=Electronics`).
- `GET /api/v1/products/:id`: Get detailed information about a single product.
- `POST /api/v1/products`: Add a new product (**JWT Required**).
- `PATCH /api/v1/products/:id`: Update an existing product (**JWT Required**).
- `DELETE /api/v1/products/:id`: Remove a product (**JWT Required**).

## OOP Principles at Work
- **Encapsulation**: Each layer (Route → Controller → Service → Repository) has clear boundaries and manages its own state/logic.
- **Inheritance**: Base classes provide a shared implementation for standard CRUD operations, reducing code size and errors.
- **Singleton Pattern**: Repositories and Services are exported as singleton instances to ensure a consistent data state across the app.
