# Node.js Redis API

Welcome to the **Node.js Redis API**! This project is a simple API built using Node.js and Redis. It provides endpoints to create, read, update, and delete items stored in a Redis database.

## Features

- **CRUD Operations**: Create, read, update, and delete items.
- **Swagger Documentation**: Interactive API documentation available at `/api-docs`.
- **Health Check**: Endpoint to check the health status of the API.
- **Docker Support**: Easily run the application using Docker and Docker Compose.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 14 or higher)
- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)

### Installation

1. Clone the repository:
    ```sh
    git clone https://github.com/your-username/nodejs-redis-api.git
    cd nodejs-redis-api
    ```

2. Install dependencies:
    ```sh
    npm install
    ```

3. Create a [.env](http://_vscodecontentref_/0) file based on the [.env.sample](http://_vscodecontentref_/1):
    ```sh
    cp .env.sample .env
    ```

4. Build the project:
    ```sh
    npm run build
    ```

### Running the Application

#### Using Node.js

1. Start the application:
    ```sh
    npm start
    ```

2. The API will be available at `http://localhost:3000`.

#### Using Docker

1. Build and start the containers:
    ```sh
    docker-compose up --build
    ```

2. The API will be available at `http://localhost:3000`.

### API Documentation

The API documentation is available at `http://localhost:3000/api-docs`. It is generated using Swagger and provides an interactive interface to test the API endpoints.

### Endpoints

- `GET /api/items/:id`: Get an item by ID.
- `POST /api/items`: Create a new item.
- `PUT /api/items/:id`: Update an item by ID.
- `DELETE /api/items/:id`: Delete an item by ID.
- `GET /api/health`: Check the health status of the API.

### Project Structure

- [index.ts](http://_vscodecontentref_/2): Entry point of the application.
- [routes.ts](http://_vscodecontentref_/3): Defines the API routes.
- [redisClient.ts](http://_vscodecontentref_/4): Redis client configuration.
- [swagger.ts](http://_vscodecontentref_/5): Swagger setup for API documentation.
- [logger.ts](http://_vscodecontentref_/6): Simple logger for logging messages.

### License

This project is licensed under the MIT License.

---

Happy coding!