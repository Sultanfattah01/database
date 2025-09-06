from fastapi import FastAPI, Depends, HTTPException
from app.config import setup_cors
from app.database import get_db, create_tables
from app.models import User
from pydantic import BaseModel
from sqlalchemy.orm import Session




app = FastAPI()

setup_cors(app)

# Pydantic model for request validation
class UserCreate(BaseModel):
    email: str

@app.get("/")
async def root():
    return {"message": "backend is running"}

@app.get("/api/users")
async def get_users(db: Session = Depends(get_db)):
    users = db.query(User).all()
    return {"users": [{"id": user.id, "email": user.email, "created_at": user.created_at} for user in users]}

@app.post("/api/users")
async def create_user(user: UserCreate, db: Session = Depends(get_db)):
    try:
        
        existing_user = db.query(User).filter(User.email == user.email).first()
        if existing_user:
            raise HTTPException(status_code=400, detail="Email already exists")
        
        # Create new user
        db_user = User(email=user.email)
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        
        return {"message": "User created successfully", "id": db_user.id, "email": db_user.email}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@app.on_event("startup")
async def on_startup():
    create_tables()
    print("Backend is Running...")









if __name__ == "__main__":
    print("backend is running...")
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)