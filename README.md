# TaskFlow - To-Do App

A full-stack to-do list web application built with **React (Vite)** and **Django REST Framework**.

## Features
- Add new tasks persisted in SQLite
- Toggle task completion status (saved across page reloads)
- Clear all tasks at once
- Scrollable task list with responsive Bootstrap styling

## Tech Stack
- **Frontend:** React, Vite, Bootstrap, CSS
- **Backend:** Django, Django REST Framework, `django-cors-headers`, SQLite

## Project Structure
- `backend/` — Django REST API (`todo_api` project, `tasks` app)
- `frontend/` — React + Vite frontend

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