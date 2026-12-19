
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from s3_storage import s3, S3_BUCKET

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

@app.post("/upload")
def upload_to_s3(file: UploadFile = File(...)):
    try:
        s3.upload_fileobj(
            file.file,
            S3_BUCKET,
            file.filename
        )
        return {
            "status": "success",
            "filename": file.filename,
            "message": "File uploaded to WinterCare storage"
        }
    except Exception as error:
        return {
            "status": "error",
            "message": str(error)
        }

@app.get("/files")
def get_uploaded_files():
    try:
        response = s3.list_objects_v2(Bucket=S3_BUCKET)
        files = [
            {
                "filename": item["Key"],
                "size": item["Size"]
            }
            for item in response.get("Contents", [])
        ]
        return {
            "status": "success",
            "files": files
        }
    except Exception as error:
        return {
            "status": "error",
            "message": str(error)
        }

@app.delete("/files/{filename}")
def delete_uploaded_file(filename: str):
    try:
        s3.delete_object(
            Bucket=S3_BUCKET,
            Key=filename
        )
        return {
            "status": "success",
            "filename": filename,
            "message": "File deleted successfully"
        }
    except Exception as error:
        return {
            "status": "error",
            "message": str(error)
        }
