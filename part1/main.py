from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

import models
from database import engine, SessionLocal

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")


@app.get("/", response_class=HTMLResponse)
def home(request: Request):
    db = SessionLocal()
    students = db.query(models.Student).all()
    db.close()
    return templates.TemplateResponse(
        "index.html",
        {"request": request, "students": students}
    )


@app.get("/add", response_class=HTMLResponse)
def add_student_page(request: Request):
    return templates.TemplateResponse("add_student.html", {"request": request})


@app.post("/add")
def add_student(
    student_id: str = Form(...),
    name: str = Form(...),
    birth_year: int = Form(...),
    major: str = Form(...),
    gpa: float = Form(...)
):
    db = SessionLocal()

    existing_student = db.query(models.Student).filter(
        models.Student.student_id == student_id
    ).first()

    if not existing_student:
        student = models.Student(
            student_id=student_id,
            name=name,
            birth_year=birth_year,
            major=major,
            gpa=gpa
        )
        db.add(student)
        db.commit()

    db.close()
    return RedirectResponse(url="/", status_code=303)


@app.get("/edit/{student_id}", response_class=HTMLResponse)
def edit_student_page(request: Request, student_id: str):
    db = SessionLocal()
    student = db.query(models.Student).filter(
        models.Student.student_id == student_id
    ).first()
    db.close()

    return templates.TemplateResponse(
        "edit_student.html",
        {"request": request, "student": student}
    )


@app.post("/edit/{student_id}")
def edit_student(
    student_id: str,
    name: str = Form(...),
    birth_year: int = Form(...),
    major: str = Form(...),
    gpa: float = Form(...)
):
    db = SessionLocal()
    student = db.query(models.Student).filter(
        models.Student.student_id == student_id
    ).first()

    if student:
        student.name = name
        student.birth_year = birth_year
        student.major = major
        student.gpa = gpa
        db.commit()

    db.close()
    return RedirectResponse(url="/", status_code=303)


@app.get("/delete/{student_id}")
def delete_student(student_id: str):
    db = SessionLocal()
    student = db.query(models.Student).filter(
        models.Student.student_id == student_id
    ).first()

    if student:
        db.delete(student)
        db.commit()

    db.close()
    return RedirectResponse(url="/", status_code=303)