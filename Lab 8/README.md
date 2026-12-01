# CSE343 Lab 8 – Mini-Twitter REST API (Node.js + Express)

Data is stored in JavaScript arrays (`users`, `posts`, `comments`, `follows`), so it resets every time the server restarts.

## Run
```bash
npm install      # installs express
npm start        # or: node server.js
```
Server: http://localhost:3000

## Test with Thunder Client
Thunder Client sidebar → **Collections** → ☰ menu → **Import** → choose `thunder-collection_Lab8.json`.
Run the folders **in order (1 → 6)**, because later requests use the IDs created earlier.

## Endpoints
| Method | Path | Body | Success |
|---|---|---|---|
| POST | /users | `{username, name, bio?}` | 201 |
| GET | /users | – | 200 |
| GET | /users/:id | – | 200 |
| PUT | /users/:id | `{username?, name?, bio?}` | 200 |
| DELETE | /users/:id | – | 204 |
| GET | /users/:id/posts | – | 200 |
| POST | /users/:id/follow | `{followerId}` | 201 |
| DELETE | /users/:id/follow | `{followerId}` | 204 |
| GET | /users/:id/followers | – | 200 |
| GET | /users/:id/following | – | 200 |
| POST | /posts | `{userId?, title, content}` | 201 |
| GET | /posts | – | 200 |
| GET | /posts/:id | – | 200 |
| PUT | /posts/:id | `{title?, content?}` | 200 |
| DELETE | /posts/:id | – | 204 |
| POST | /posts/:id/likes | `{userId}` | 201 |
| GET | /posts/:id/likes | – | 200 |
| DELETE | /posts/:id/likes | `{userId}` | 204 |
| POST | /posts/:id/comments | `{userId?, content}` | 201 |
| GET | /posts/:id/comments | – | 200 |
| DELETE | /posts/:postId/comments/:commentId | – | 204 |

Errors: `400` missing fields, `404` not found.
