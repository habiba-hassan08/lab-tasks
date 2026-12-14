# Course Management API (Udemy-Style) — CSE343 Lab 9

Express.js + MongoDB (Mongoose) + Express Router.

## Folder structure
```
course-api/
├── server.js              -> Express server, MongoDB connection, mounts the router
├── routes/
│   └── courseRouter.js    -> All /courses endpoints (CRUD)
├── models/
│   └── Course.js          -> Mongoose schema + model for courses
├── package.json
└── README.md
```

## How to run
1. Open the `course-api` folder in VS Code and open a terminal.
2. Install packages:
   ```
   npm install
   ```
3. Open `server.js` and set `uri`:
   - **MongoDB Atlas:** paste your cluster connection string (add a database name, e.g. `/courseDB`).
   - **Local MongoDB:** keep the default `mongodb://127.0.0.1:27017/courseDB`.
4. Start the server:
   ```
   node server.js
   ```
   You should see `Server is running on http://localhost:5000` and `Successful Connection to MongoDB`.

## Endpoints
| Method | URL | Description |
|--------|-----|-------------|
| POST   | /courses     | Create a course (JSON body) |
| GET    | /courses     | Get all courses |
| GET    | /courses/:id | Get one course by its `_id` |
| PUT    | /courses/:id | Update a course (send only the fields to change) |
| DELETE | /courses/:id | Delete a course |

## Testing with sample data (Postman / Thunder Client)
Set header `Content-Type: application/json` for POST and PUT.

**1. POST** `http://localhost:5000/courses` — send each of these one at a time:
```json
{ "title": "The Complete Node.js Bootcamp", "description": "Build REST APIs with Node, Express and MongoDB", "instructor": "Ahmed Ali", "price": 49.99, "category": "Web Development" }
```
```json
{ "title": "UI/UX Design Fundamentals", "description": "Learn Figma, wireframes and prototyping", "instructor": "Sara Mostafa", "price": 39.99, "category": "Design", "enrolledStudents": 120 }
```
```json
{ "title": "Digital Marketing Masterclass", "description": "SEO, social media and email marketing", "instructor": "Omar Hassan", "price": 29.99, "category": "Marketing" }
```
The first and third courses come back with `"enrolledStudents": 0` (the default). Copy an `_id` from the response.

**2. GET** `http://localhost:5000/courses` → array of all 3 courses.

**3. GET** `http://localhost:5000/courses/<_id>` → that single course.

**4. PUT** `http://localhost:5000/courses/<_id>`
```json
{ "price": 19.99, "enrolledStudents": 250 }
```
→ `Course updated successfully`. GET it again to see the new values.

**5. DELETE** `http://localhost:5000/courses/<_id>` → `Course deleted successfully`.
Calling it again → `404 Course not found`.

Missing a required field in POST (e.g. no `price`) → `400 Could not create course`.
