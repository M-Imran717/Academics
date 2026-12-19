# backend/managers/teacher_manager.py
from abstract_classes.base_manager import BaseManager

class TeacherManager(BaseManager):
    def __init__(self, db):
        try:
            super().__init__(db)
        except Exception as e:
            print("Problem in TeacherManager:", e)

    def get_data(self, query, values=None):
        try:
            return self.get_db().get_data(query, values)
        except Exception as e:
            print("Can not get data", e)
            return []

    def save_data(self, query, values=None):
        try:
            return self.get_db().save_data(query, values)
        except Exception as e:
            print("Can not save data", e)
            return None

    def get_teacher_details(self, teacher_id):
        try:
            query = "SELECT TEACHER.name AS teacherName, DEPARTMENT.name AS departmentName FROM TEACHER JOIN DEPARTMENT ON TEACHER.dept_id = DEPARTMENT.dept_id WHERE TEACHER.teacher_id = %s"
            rows = self.get_data(query, (teacher_id,))
            if len(rows) == 0:
                return None
            return rows[0]
        except Exception as e:
            print("Error in get_teacher_details", e)
            return None

    def get_teacher_years(self, teacher_id):
        try:
            query = "SELECT DISTINCT academic_year FROM TEACHES WHERE teacher_id = %s ORDER BY academic_year DESC"
            rows = self.get_data(query, (teacher_id,))
            years = []
            for row in rows:
                years.append(str(row["academic_year"]))
            return years
        except Exception as e:
            print("Error in get_teacher_years", e)
            return []

    def get_teacher_courses(self, teacher_id, academic_year):
        try:
            query = "SELECT COURSE.course_id, COURSE.course_code, COURSE.title, COURSE.credit FROM COURSE JOIN TEACHES ON COURSE.course_id = TEACHES.course_id WHERE TEACHES.teacher_id = %s AND TEACHES.academic_year = %s"
            rows = self.get_data(query, (teacher_id, academic_year))
            return rows
        except Exception as e:
            print("Error in get_teacher_courses", e)
            return []
