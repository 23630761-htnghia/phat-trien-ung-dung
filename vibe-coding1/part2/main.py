from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse, RedirectResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from sqlalchemy import func
import io
import csv

import models
from database import engine, SessionLocal

models.Base.metadata.create_all(bind=engine)

app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")


def seed_classes():
    db = SessionLocal()
    if db.query(models.Class).count() == 0:
        db.add_all([
            models.Class(class_id="C01", class_name="Khoa hoc may tinh 1", advisor="Nguyen Van A"),
            models.Class(class_id="C02", class_name="Cong nghe thong tin 2", advisor="Tran Thi B"),
            models.Class(class_id="C03", class_name="He thong thong tin 3", advisor="Le Van C"),
        ])
        db.commit()
    db.close()

seed_classes()


@app.get("/", response_class=HTMLResponse)
def home(request: Request, search: str = ""):
    db = SessionLocal()

    query = db.query(models.Student)
    if search:
        query = query.filter(models.Student.name.ilike(f"%{search}%"))

    students = query.all()
    classes = db.query(models.Class).all()

    total_students = db.query(models.Student).count()
    avg_gpa = db.query(func.avg(models.Student.gpa)).scalar()
    stats_by_major = (
        db.query(models.Student.major, func.count(models.Student.student_id))
        .group_by(models.Student.major)
        .all()
    )

    class_map = {c.class_id: c for c in classes}
    db.close()

    return templates.TemplateResponse(
        "index.html",
        {
            "request": request,
            "students": students,
            "search": search,
            "class_map": class_map,
            "total_students": total_students,
            "avg_gpa": round(avg_gpa, 2) if avg_gpa else 0,
            "stats_by_major": stats_by_major,
        }
    )


@app.get("/add", response_class=HTMLResponse)
def add_page(request: Request):
    db = SessionLocal()
    classes = db.query(models.Class).all()
    db.close()
    return templates.TemplateResponse("add_student.html", {"request": request, "classes": classes})


@app.post("/add")
def add_student(
    student_id: str = Form(...),
    name: str = Form(...),
    birth_year: int = Form(...),
    major: str = Form(...),
    gpa: float = Form(...),
    class_id: str = Form(...)
):
    db = SessionLocal()
    student = models.Student(
        student_id=student_id,
        name=name,
        birth_year=birth_year,
        major=major,
        gpa=gpa,
        class_id=class_id
    )
    db.add(student)
    db.commit()
    db.close()
    return RedirectResponse(url="/", status_code=303)


@app.get("/edit/{student_id}", response_class=HTMLResponse)
def edit_page(request: Request, student_id: str):
    db = SessionLocal()
    student = db.query(models.Student).filter(models.Student.student_id == student_id).first()
    classes = db.query(models.Class).all()
    db.close()
    return templates.TemplateResponse(
        "edit_student.html",
        {"request": request, "student": student, "classes": classes}
    )


@app.post("/edit/{student_id}")
def edit_student(
    student_id: str,
    name: str = Form(...),
    birth_year: int = Form(...),
    major: str = Form(...),
    gpa: float = Form(...),
    class_id: str = Form(...)
):
    db = SessionLocal()
    student = db.query(models.Student).filter(models.Student.student_id == student_id).first()

    if student:
        student.name = name
        student.birth_year = birth_year
        student.major = major
        student.gpa = gpa
        student.class_id = class_id
        db.commit()

    db.close()
    return RedirectResponse(url="/", status_code=303)


@app.get("/delete/{student_id}")
def delete_student(student_id: str):
    db = SessionLocal()
    student = db.query(models.Student).filter(models.Student.student_id == student_id).first()

    if student:
        db.delete(student)
        db.commit()

    db.close()
    return RedirectResponse(url="/", status_code=303)


@app.get("/export")
def export_csv():
    db = SessionLocal()
    students = db.query(models.Student).all()
    db.close()

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["student_id", "name", "birth_year", "major", "gpa", "class_id"])

    for s in students:
        writer.writerow([s.student_id, s.name, s.birth_year, s.major, s.gpa, s.class_id])

    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=students.csv"}
    )