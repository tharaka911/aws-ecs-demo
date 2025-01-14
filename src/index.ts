import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import routes from './routes';
import swaggerSetup from './swagger';
import logger from './logger';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to log requests
// app.use((req, res, next) => {
//     const logMessage = `${req.method} ${req.url} ${res.statusCode}`;
//     logger.log(logMessage);
//     next();
// });

app.use(bodyParser.json());
app.use('/api', routes);

// Root route
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Node.js Redis API</title>
            <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
            <style>
                body {
                    font-family: 'Roboto', sans-serif;
                    background-color: #121212;
                    color: #ffffff;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    height: 100vh;
                    margin: 0;
                }
                h1 {
                    font-size: 2.5rem;
                    margin-bottom: 1rem;
                }
                p {
                    font-size: 1.2rem;
                    margin: 0.5rem 0;
                }
                a {
                    color: #1e90ff;
                    text-decoration: none;
                }
                a:hover {
                    text-decoration: underline;
                }
            </style>
        </head>
        <body>
            <h1>Welcome to the Node.js Redis API</h1>
            <p>Use <a href="/api/health">/api/health</a> to check the health status.</p>
            <p>Visit <a href="/api-docs">/api-docs</a> for API documentation.</p>
        </body>
        </html>
    `);
});

// Setup Swagger
swaggerSetup(app);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});