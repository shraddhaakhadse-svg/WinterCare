# ❄️ WinterCare – Smart Winter Safety Assistant

**Stay Safe. Stay Warm. Stay Prepared.**

WinterCare is a web-based winter safety assistant designed to help people prepare for cold weather. It provides live weather updates, weather-based safety recommendations, an interactive winter preparation checklist, and cloud-storage functionality for managing important files.

## 🌟 Features

- **Live Weather Updates:** Get current weather information for different cities using the Open-Meteo API.
- **Smart Safety Recommendations:** Receive practical winter safety guidance based on weather conditions.
- **Winter Preparation Checklist:** Interactive checklist to track winter preparation tasks.
- **Progress Tracking:** Monitor checklist completion with a dynamic progress bar.
- **Cloud File Storage:** Upload and manage files through an Amazon S3-compatible storage service.
- **File Management:** View uploaded files and delete them when no longer needed.
- **Backend Health Monitoring:** Check whether the FastAPI backend is running.
- **Responsive Interface:** Clean, modern Arctic Blue design for a user-friendly experience.

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- FastAPI
- Uvicorn
- Boto3

### APIs and Storage
- Open-Meteo API – Weather information
- Amazon S3-compatible storage – File storage
- LocalStack – Local AWS service emulation during development

## 📁 Project Structure

```text
WinterCare/
│
├── backend/
│   ├── main.py
│   ├── s3_storage.py
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

## 🚀 How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/shraddhaakhadse-svg/WinterCare.git
cd WinterCare
```

### 2. Set Up the Backend

Open a terminal and navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required packages:

```bash
python -m pip install -r requirements.txt
```

### 3. Start the Backend

```bash
python -m uvicorn main:app --reload
```

Backend URL: http://127.0.0.1:8000

API documentation: http://127.0.0.1:8000/docs

### 4. Start LocalStack Storage

For local development, start LocalStack with the LocalStack CLI:

```bash
lstk start
```

Create the storage bucket if it does not already exist:

```bash
lstk aws s3 mb s3://wintercare-storage
```

The backend uses the local S3-compatible endpoint at:

```text
http://localhost:4566
```

### 5. Run the Frontend

Open the `frontend` folder in VS Code.

Use the **Live Server** extension to open `index.html` in your browser.

Make sure the backend and LocalStack are running for the cloud-storage features to work.

## 🌦️ Weather Data

WinterCare uses the Open-Meteo API to retrieve weather information and provide useful winter safety recommendations.

## ☁️ Cloud Storage

The application uses Boto3 to communicate with an S3-compatible storage service.

LocalStack provides a local AWS environment for development and testing. The storage integration can be configured for Amazon S3 when deploying with AWS credentials and the appropriate endpoint configuration.

## 🎯 Project Purpose

WinterCare aims to make winter preparation easier and more accessible by combining weather information, practical safety recommendations, preparation tracking, and file management in one application.

**WinterCare – Your Smart Companion for Winter Safety.**