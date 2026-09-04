from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import analytics, articles, health, knowledge, projects

app = FastAPI(title="ClarkLab Knowledge API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://www.clarklab.cn", "https://clarklab.cn", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)

app.include_router(analytics.router, prefix="/api")
app.include_router(health.router, prefix="/api")
app.include_router(articles.router, prefix="/api")
app.include_router(knowledge.router, prefix="/api")
app.include_router(projects.router, prefix="/api")

