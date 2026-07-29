---
name: Use My Template
description: Use this skill when asked to create a new service or backend using MY TEMPLATE, or when asked to follow my template patterns.
---

# Scaffolding a New Service using MY TEMPLATE

When the user asks you to create a new backend service using their template, you must follow these architectural guidelines to ensure the new service matches the pattern of the \	emplate-nodejs-server\:

## 1. File Structure & Location
- The template resides at \C:\Users\Alpha\Desktop\Active Projects\contracts\dev\backend\template-nodejs-server\.
- You can copy its structure, including the \src/errors\, \src/utils\, \src/middlewares\, and \src/config\ folders when scaffolding a new service.

## 2. Global Middlewares & Error Handling
- All services must use \morgan('dev')\, \cors\, and \express.json()\.
- All services must use a global \
otFoundHandler\ and \errorHandler\ (found in \src/middlewares/error-handler.js\).
- Any thrown errors should utilize the \ApiError\ class (found in \src/errors/api-error.js\).
- All asynchronous controller functions must be wrapped in the \catchError\ middleware (found in \src/errors/catch-error.js\).

## 3. Standardized Responses
- Always use the \ApiResponse\ static utility (found in \src/utils/api-response.js\) for returning data from controllers. 
  - e.g., \eturn ApiResponse.success(res, "Success", data);\
  - e.g., \eturn ApiResponse.notFound(res, "Resource not found");\

## 4. Static Classes for Services and Controllers
- All Services (\*.service.js\) and Controllers (\*.controller.js\) must be declared as \export class ClassName { ... }\ containing exclusively \static\ methods.
- Do not use \module.exports\ or individual \export const functionName\.
- e.g., \export class RabbitMQService { static connectRabbitMQ = async () => { ... } }\

## 5. System Routes
- Always include \system.routes.js\ which exports a health check endpoint at \/api/system/health\.
- Ensure it is rate-limited using \express-rate-limit\ (via \src/utils/rate-limiter.js\).

## 6. Message Queues (RabbitMQ)
- Use a \RabbitMQService\ pattern (static class) to handle amqp connections during app bootstrap (e.g., \wait RabbitMQService.connectRabbitMQ()\).

Follow these guidelines diligently whenever asked to scaffold or refactor using the template.
