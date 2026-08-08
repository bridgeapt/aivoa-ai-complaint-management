from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers.complaints import router as complaint_router
from app.database import engine, Base
from app import models


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="AI Complaint Management API",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5174",
    "http://127.0.0.1:5174",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register the complaint router
app.include_router(
    complaint_router,
    prefix="/api",
    tags=["Complaints"]
)


@app.get("/")
def home():
    return {
        "message": "AI Complaint Management Backend Running 🚀"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }