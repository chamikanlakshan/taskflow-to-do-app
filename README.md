# TaskFlow - To-Do App

A full-stack to-do list web application built with **React (Vite)** and **Django REST Framework**.

**Live Demo:** [https://taskflow-to-do-app-nine.vercel.app](https://taskflow-to-do-app-nine.vercel.app)

## Screenshots

| Login Screen | Task List |
| :---: | :---: |
| ![TaskFlow Login](screenshots/taskflow_login.png) | ![TaskFlow UI](screenshots/taskflow_ui.png) |

## Features
- User accounts with JWT authentication (sign up, login, logout, 7-day tokens)
- Separate, persistent task lists per account stored in SQLite
- Add tasks, toggle completion with live progress badge, delete individual tasks, or clear all
- Responsive dark-indigo glass UI with 3D card flip transition and custom scrollbar

## Tech Stack
- **Frontend:** React, Vite, Bootstrap, CSS
- **Backend:** Django, Django REST Framework, `djangorestframework-simplejwt`, `django-cors-headers`, SQLite

## Project Structure
- `backend/` — Django REST API (`todo_api` project, `tasks` app)
- `frontend/` — React + Vite frontend
- `screenshots/` — App preview images

## Setup & Running Locally

### 1. Backend (Django)
```bash
cd backend
python -m venv venv
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# macOS/Linux:
# source venv/bin/activate

pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
Backend runs at `http://127.0.0.1:8000/api/tasks/`.

### 2. Frontend (React)
In a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.