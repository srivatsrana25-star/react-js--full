# Auth System with Protected Pages (ReactJS)

## Run
    npm install
    npm run dev

Demo login: `emilys` / `emilyspass` (public test account from dummyjson.com).

## Features
- Login and logout with a JWT stored in localStorage
- Token expiry check and automatic logout
- Protected `/dashboard` and `/profile`, redirect to `/login`
- API base URL and auth endpoints in `.env`
- Login errors and unauthorized (401/403) responses handled
