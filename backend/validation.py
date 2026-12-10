# backend/validation.py

RECORD_STATUSES = {"open", "closed"}
STUDENT_STATUSES = {"enrolled", "pending", "withdrawn"}


def _as_dict(data):
    return data if isinstance(data, dict) else {}


def validate_record(data):
    """Returns (errors, title, status)."""
    errors = {}
    data = _as_dict(data)

    title = str(data.get("title", "")).strip()
    status = str(data.get("status", "open")).strip().lower()

    if not title:
        errors["title"] = "Title is required."
    elif len(title) > 120:
        errors["title"] = "Title must be 120 characters or fewer."

    if status not in RECORD_STATUSES:
        errors["status"] = "Status must be 'open' or 'closed'."

    return errors, title, status


def validate_student(data):
    """Returns (errors, cleaned) where cleaned has the model's field values."""
    errors = {}
    data = _as_dict(data)

    full_name = str(data.get("fullName", "")).strip()
    student_number = str(data.get("studentNumber", "")).strip()
    program = str(data.get("program", "")).strip()
    status = str(data.get("status", "enrolled")).strip().lower()

    if not full_name:
        errors["fullName"] = "Full name is required."
    elif len(full_name) > 120:
        errors["fullName"] = "Full name must be 120 characters or fewer."

    if not student_number:
        errors["studentNumber"] = "Student number is required."
    elif len(student_number) > 50:
        errors["studentNumber"] = "Student number must be 50 characters or fewer."

    if not program:
        errors["program"] = "Program is required."
    elif len(program) > 120:
        errors["program"] = "Program must be 120 characters or fewer."

    if status not in STUDENT_STATUSES:
        errors["status"] = "Status must be enrolled, pending, or withdrawn."

    cleaned = {
        "fullName": full_name,
        "studentNumber": student_number,
        "program": program,
        "status": status,
    }
    return errors, cleaned