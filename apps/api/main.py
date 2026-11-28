
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timezone

app = FastAPI(
    title="CampusFlow AI API",
    description="Verified Opportunity Intelligence Platform",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "name": "CampusFlow AI",
        "message": "Opportunity intelligence API is running",
        "version": "0.1.0",
    }

@app.get("/api/v1/health")
async def health():
    return {
        "status": "healthy",
        "service": "campusflow-api",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }