# backend/app.py
import os
from flask import Flask, request, session
from sqlalchemy import select
from werkzeug.security import generate_password_hash, check_password_hash

from database import Base, SessionLocal, engine
from models import Student
from validation import validate_student

app = Flask(__name__)

# Signed session cookie key (local classroom development fallback)
app.secret_key = os.environ.get("SECRET_KEY", "dev-only-change-me")

# Classroom demo credentials (hashed via Werkzeug)
DEMO_USER = {
    "username": "demo",
    "password_hash": generate_password_hash("change-me"),
}

# Create missing SQLite database tables on boot
Base.metadata.create_all(engine)


# --- Serializers ---

def student_to_dict(student):
    return {
        "id": student.id,
        "fullName": student.fullName,
        "studentNumber": student.studentNumber,
        "program": student.program,
        "status": student.status,
    }


# --- Helpers ---

def require_login():
    """Authorization check helper for protected endpoints."""
    if "username" not in session:
        return {"error": "Login required"}, 401
    return None


# --- Health ---

@app.get("/api/health")
def health():
    return {"status": "ok"}


# --- Students ---

@app.get("/api/students")
def list_students():
    with SessionLocal() as db:
        items = db.scalars(select(Student).order_by(Student.id)).all()
        return [student_to_dict(item) for item in items]


@app.post("/api/students")
def create_student():
    denied = require_login()
    if denied:
        return denied

    errors, cleaned = validate_student(request.get_json(silent=True))
    if errors:
        return {"errors": errors}, 400

    student = Student(
        fullName=cleaned["fullName"],
        studentNumber=cleaned["studentNumber"],
        program=cleaned["program"],
        status=cleaned["status"],
    )

    with SessionLocal() as db:
        db.add(student)
        db.commit()
        db.refresh(student)
        return student_to_dict(student), 201


# Check order for protected routes: login (401) -> validation (400) -> lookup (404)
@app.put("/api/students/<int:student_id>")
def update_student(student_id):
    denied = require_login()
    if denied:
        return denied

    errors, cleaned = validate_student(request.get_json(silent=True))
    if errors:
        return {"errors": errors}, 400

    with SessionLocal() as db:
        student = db.get(Student, student_id)
        if student is None:
            return {"error": "Student not found"}, 404

        student.fullName = cleaned["fullName"]
        student.studentNumber = cleaned["studentNumber"]
        student.program = cleaned["program"]
        student.status = cleaned["status"]
        db.commit()
        db.refresh(student)
        return student_to_dict(student)


@app.delete("/api/students/<int:student_id>")
def delete_student(student_id):
    denied = require_login()
    if denied:
        return denied

    with SessionLocal() as db:
        student = db.get(Student, student_id)
        if student is None:
            return {"error": "Student not found"}, 404

        db.delete(student)
        db.commit()
        return {"ok": True}


# --- Authentication & Session Endpoints ---

@app.post("/api/login")
def login():
    data = request.get_json(silent=True) or {}
    username = str(data.get("username", "")).strip()
    pwd = str(data.get("password", ""))

    if username != DEMO_USER["username"] or not check_password_hash(
        DEMO_USER["password_hash"], pwd
    ):
        return {"error": "Invalid credentials"}, 401

    session["username"] = username
    return {"username": username}


@app.get("/api/session")
def session_status():
    return {"username": session.get("username")}


@app.post("/api/logout")
def logout():
    session.clear()
    return {"ok": True}


if __name__ == "__main__":
    app.run(debug=True)