
# WinterCare ❄️

### Smart Winter Safety Assistant

WinterCare is a web-based application that helps people prepare for cold weather through weather updates, safety recommendations, and a winter preparation checklist.

## Features

- Live weather information using Open-Meteo.
- Weather-based winter safety recommendations.
- Interactive winter preparation checklist.
- Checklist progress tracking.
- FastAPI backend health monitoring.
- Simple and user-friendly interface.

## Technologies Used

- HTML
- CSS
- JavaScript
- Python
- FastAPI
- Open-Meteo API

## Project Structure

```text
WinterCare/
├── backend/
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## How to Run

### Frontend
Open `frontend/index.html` in your web browser.

### Backend

Open a terminal:

```bash
cd backend
python -m venv venv
```

Activate the environment in Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

Start the backend:

```bash
python -m uvicorn main:app --reload
```

Backend API: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

## Weather Data

Weather information is retrieved from Open-Meteo.

## Project Purpose

WinterCare aims to make winter preparation easier by providing accessible weather information and practical safety guidance.
