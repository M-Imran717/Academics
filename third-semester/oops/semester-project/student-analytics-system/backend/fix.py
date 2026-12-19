import os

files = {}

files["handlers/get_department_handler.py"] = '''
from abstract_classes.base_handler import BaseHandler
from managers.auth_manager import AuthManager

class GetDepartmentsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__auth_manager = AuthManager(db)
        except Exception as e:
            print("Problem in GetDepartmentsHandler:", e)
    def handle(self):
        try:
            return self.__auth_manager.get_departments()
        except Exception as e:
            print("Error in GetDepartmentsHandler handle", e)
            return []
'''

files["handlers/add_assessment_handler.py"] = '''
from abstract_classes.base_handler import BaseHandler
from managers.assessment_manager import AssessmentManager
from utility.cookie_manager import CookieManager

class AddAssessmentHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__assessment_manager = AssessmentManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in AddAssessmentHandler:", e)
    def handle(self, request, data):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"success": False, "message": "Not logged in"}
            return self.__assessment_manager.add_assessment(data["course_id"], data["type"], data["total_marks"], data["weightage"], data["date"], data["academic_year"])
        except Exception as e:
            print("Error in AddAssessmentHandler handle", e)
            return {"success": False, "message": "Failed to add assessment"}
'''

files["handlers/approve_account_handler.py"] = '''
from abstract_classes.base_handler import BaseHandler
from managers.hod_manager import HodManager
from utility.cookie_manager import CookieManager

class ApproveAccountHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__hod_manager = HodManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in ApproveAccountHandler:", e)
    def handle(self, request, teacher_id):
        try:
            hod_id = self.__cookie_manager.get_teacher_id(request)
            if hod_id is None:
                return {"success": False, "message": "Not logged in"}
            result = self.__hod_manager.update_teacher_status(teacher_id, "ACTIVE")
            if result is None:
                return {"success": False, "message": "Failed to approve account"}
            return {"success": True}
        except Exception as e:
            print("Error in ApproveAccountHandler handle", e)
            return {"success": False, "message": "Failed to approve account"}
'''

files["handlers/get_at_risk_student_handler.py"] = '''
from abstract_classes.base_handler import BaseHandler
from managers.result_manager import ResultManager
from utility.cookie_manager import CookieManager

class GetAtRiskStudentsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__result_manager = ResultManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetAtRiskStudentsHandler:", e)
    def handle(self, request, course_id):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return []
            return self.__result_manager.get_at_risk_students(course_id)
        except Exception as e:
            print("Error in GetAtRiskStudentsHandler handle", e)
            return []
'''

files["managers/course_manager.py"] = '''
from abstract_classes.base_manager import BaseManager

class CourseManager(BaseManager):
    def __init__(self, db):
        try:
            super().__init__(db)
        except Exception as e:
            print("Problem in CourseManager:", e)
    def get_course_details(self, course_id):
        try:
            query = "SELECT COURSE.course_id, COURSE.course_code, COURSE.title, COURSE.credit, DEPARTMENT.name AS department FROM COURSE JOIN DEPARTMENT ON COURSE.dept_id = DEPARTMENT.dept_id WHERE COURSE.course_id = %s"
            rows = self.get_db().get_data(query, (course_id,))
            if len(rows) == 0:
                return None
            return rows[0]
        except Exception as e:
            print("Error in get_course_details", e)
            return None
'''

files["managers/assessment_manager.py"] = '''
from abstract_classes.base_manager import BaseManager

class AssessmentManager(BaseManager):
    def __init__(self, db):
        try:
            super().__init__(db)
        except Exception as e:
            print("Problem in AssessmentManager:", e)
    def add_assessment(self, course_id, assessment_type, total_marks, weightage, date, academic_year):
        try:
            query = "SELECT COUNT(*) AS total FROM ASSESSMENT WHERE course_id = %s AND type = %s AND academic_year = %s"
            rows = self.get_db().get_data(query, (course_id, assessment_type, academic_year))
            number = rows[0]["total"] + 1
            query = "INSERT INTO ASSESSMENT (type, number, course_id, total_marks, weightage, date, academic_year) VALUES (%s, %s, %s, %s, %s, %s, %s)"
            result = self.get_db().save_data(query, (assessment_type, number, course_id, total_marks, weightage, date, academic_year))
            if result is None:
                return {"success": False, "message": "Failed to add assessment"}
            return {"success": True, "number": number}
        except Exception as e:
            print("Error in add_assessment", e)
            return {"success": False, "message": "Failed to add assessment"}
    def get_assessments_by_course(self, course_id):
        try:
            query = "SELECT assessment_id, type, number, total_marks, weightage, date, academic_year FROM ASSESSMENT WHERE course_id = %s ORDER BY date"
            return self.get_db().get_data(query, (course_id,))
        except Exception as e:
            print("Error in get_assessments_by_course", e)
            return []
'''

files["managers/enrollment_manager.py"] = '''
from abstract_classes.base_manager import BaseManager

class EnrollmentManager(BaseManager):
    def __init__(self, db):
        try:
            super().__init__(db)
        except Exception as e:
            print("Problem in EnrollmentManager:", e)
    def get_enrolled_students(self, course_id):
        try:
            query = "SELECT STUDENT.regId, STUDENT.name FROM ENROLLMENT JOIN STUDENT ON ENROLLMENT.reg_id = STUDENT.regId WHERE ENROLLMENT.course_id = %s ORDER BY STUDENT.name"
            return self.get_db().get_data(query, (course_id,))
        except Exception as e:
            print("Error in get_enrolled_students", e)
            return []
'''

files["managers/result_manager.py"] = '''
from abstract_classes.base_manager import BaseManager

class ResultManager(BaseManager):
    def __init__(self, db):
        try:
            super().__init__(db)
        except Exception as e:
            print("Problem in ResultManager:", e)
    def upload_marks(self, marks):
        try:
            saved = 0
            for item in marks:
                query = "INSERT INTO RESULT (reg_id, assessment_id, obtained_marks) VALUES (%s, %s, %s)"
                result = self.get_db().save_data(query, (item["reg_id"], item["assessment_id"], item["obtained_marks"]))
                if result is not None:
                    saved = saved + 1
            return {"success": True, "saved": saved}
        except Exception as e:
            print("Error in upload_marks", e)
            return {"success": False, "saved": 0}
    def get_overall_progress(self, course_id):
        try:
            query = "SELECT COUNT(DISTINCT ENROLLMENT.reg_id) AS total_students FROM ENROLLMENT WHERE ENROLLMENT.course_id = %s"
            rows = self.get_db().get_data(query, (course_id,))
            total_students = rows[0]["total_students"]
            query = "SELECT AVG(RESULT.obtained_marks / ASSESSMENT.total_marks * 100) AS avg_percentage, COUNT(*) AS total_results, SUM(CASE WHEN RESULT.obtained_marks / ASSESSMENT.total_marks * 100 >= 40 THEN 1 ELSE 0 END) AS passed FROM RESULT JOIN ASSESSMENT ON RESULT.assessment_id = ASSESSMENT.assessment_id WHERE ASSESSMENT.course_id = %s"
            rows = self.get_db().get_data(query, (course_id,))
            avg_percentage = rows[0]["avg_percentage"]
            if avg_percentage is None:
                avg_percentage = 0
            total_results = rows[0]["total_results"]
            passed = rows[0]["passed"]
            if total_results == 0 or passed is None:
                passing_percentage = 0
            else:
                passing_percentage = passed / total_results * 100
            return {"total_students": total_students, "avg_percentage": round(avg_percentage), "passing_percentage": round(passing_percentage), "fail_percentage": round(100 - passing_percentage)}
        except Exception as e:
            print("Error in get_overall_progress", e)
            return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}
    def get_at_risk_students(self, course_id):
        try:
            query = "SELECT STUDENT.regId, STUDENT.name, AVG(RESULT.obtained_marks / ASSESSMENT.total_marks * 100) AS avg_percentage FROM RESULT JOIN ASSESSMENT ON RESULT.assessment_id = ASSESSMENT.assessment_id JOIN STUDENT ON RESULT.reg_id = STUDENT.regId WHERE ASSESSMENT.course_id = %s GROUP BY STUDENT.regId, STUDENT.name HAVING avg_percentage < 40 ORDER BY avg_percentage"
            return self.get_db().get_data(query, (course_id,))
        except Exception as e:
            print("Error in get_at_risk_students", e)
            return []
'''

for path, code in files.items():
    try:
        with open(path, "w", encoding="utf-8") as f:
            f.write(code.strip() + "\n")
        print("done", path)
    except Exception as e:
        print("failed", path, e)

print("all done")