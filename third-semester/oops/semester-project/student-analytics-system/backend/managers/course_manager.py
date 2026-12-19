from abstract_classes.base_manager import BaseManager

class CourseManager(BaseManager):
    def __init__(self, db):
        try:
            super().__init__(db)
        except Exception as e:
            print("Problem in CourseManager:", e)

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

    def get_course_details(self, course_id):
        try:
            query = "SELECT COURSE.course_id, COURSE.course_code, COURSE.title, COURSE.credit, DEPARTMENT.name AS dept_name, (SELECT ENROLLMENT.semester FROM ENROLLMENT WHERE ENROLLMENT.course_id = COURSE.course_id GROUP BY ENROLLMENT.semester ORDER BY COUNT(*) DESC LIMIT 1) AS semester, (SELECT MAX(TEACHES.academic_year) FROM TEACHES WHERE TEACHES.course_id = COURSE.course_id) AS academic_year, (SELECT COUNT(*) FROM (SELECT RESULT.reg_id FROM RESULT JOIN ASSESSMENT ON RESULT.assessment_id = ASSESSMENT.assessment_id WHERE ASSESSMENT.course_id = COURSE.course_id GROUP BY RESULT.reg_id HAVING AVG(RESULT.obtained_marks / ASSESSMENT.total_marks * 100) < 40) AS risky) AS at_risk_count FROM COURSE JOIN DEPARTMENT ON COURSE.dept_id = DEPARTMENT.dept_id WHERE COURSE.course_id = %s"
            rows = self.get_db().get_data(query, (course_id,))
            if len(rows) == 0:
                return None
            return rows[0]
        except Exception as e:
            print("Error in get_course_details", e)
            return None
