# To-Do List REST API

Node.js, Express and MongoDB (Mongoose).

## Database setup
Use one of these:
- **Local:** install MongoDB Community Server and start it.
- **Cloud:** create a free MongoDB Atlas cluster, add a database user, allow your IP address and copy the connection string.

## Environment variables
Copy `.env.example` to `.env` and fill it in:

| Variable | Meaning |
|---|---|
| MONGODB_URI | MongoDB connection string |
| PORT | Server port (default 3000) |

`.env` is not uploaded to GitHub.

## Run
Needs Node.js 20.19 or newer.

    npm install
    npm start

You should see `Connected to MongoDB` and `Server running on port 3000`.

## Test
Open `api.http` in VS Code with the REST Client extension and send the requests from top to bottom.

| Method | URL | Success | Error |
|---|---|---|---|
| POST | /api/tasks | 201 | 400 |
| GET | /api/tasks?completed=true | 200 | 400 |
| GET | /api/tasks/:id | 200 | 404 |
| PATCH | /api/tasks/:id | 200 | 400, 404 |
| DELETE | /api/tasks/:id | 204 | 404 |
