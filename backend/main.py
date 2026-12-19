
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="WinterCare API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to WinterCare API",
        "status": "Running successfully"
    }

@app.get("/health")
def health():
    return {
        "project": "WinterCare",
        "status": "Healthy"
    }
