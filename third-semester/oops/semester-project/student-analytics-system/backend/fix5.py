try:
    path = "../src/app/Teacher/Course/[course_id]/UploadAssessmentMarks/page.tsx"
    with open(path, "r", encoding="utf-8") as f:
        code = f.read()

    # Student type mein reg_id ki jagah regId, backend yahi bhejta hai
    code = code.replace(
        "type Student = {\n  reg_id: string",
        "type Student = {\n  regId: string",
    )
    # Marks list banate waqt
    code = code.replace("reg_id: s.reg_id", "reg_id: s.regId")
    # Table ki har row mein
    code = code.replace("student.reg_id", "student.regId")

    with open(path, "w", encoding="utf-8") as f:
        f.write(code)
    print("done upload marks")
except Exception as e:
    print("failed", e)