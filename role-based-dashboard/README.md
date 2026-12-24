# Role-Based Dashboard (ReactJS)

## Run
    npm install
    npm run dev

Admin login: `emilys` / `emilyspass`. A User login is shown on the login page.

## Features
- Roles: Admin and User
- Admin: Manage Users, Products. User: Profile, Orders
- Common layout (sidebar and header)
- Admin links hidden from users, 403 page for forbidden routes
- Error Boundary (test it from the dashboard home)
- JWT login, protected routes, settings in `.env`
