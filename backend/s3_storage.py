
import boto3
from botocore.exceptions import ClientError

S3_BUCKET = "wintercare-storage"

s3 = boto3.client(
    "s3",
    endpoint_url="http://localhost:4566",
    aws_access_key_id="test",
    aws_secret_access_key="test",
    region_name="us-east-1"
)


def upload_file(file_path, object_name):
    try:
        s3.upload_file(file_path, S3_BUCKET, object_name)
        return {
            "status": "success",
            "message": "File uploaded successfully"
        }
    except ClientError as error:
        return {
            "status": "error",
            "message": str(error)
        }


def list_files():
    try:
        response = s3.list_objects_v2(Bucket=S3_BUCKET)
        return [
            item["Key"]
            for item in response.get("Contents", [])
        ]
    except ClientError as error:
        return {"error": str(error)}


def delete_file(object_name):
    try:
        s3.delete_object(
            Bucket=S3_BUCKET,
            Key=object_name
        )
        return {"status": "success"}
    except ClientError as error:
        return {"status": "error", "message": str(error)}
