files = {}

files["main.py"] = '''
from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from database import DatabaseManager
from handlers.signup_handler import SignupHandler
from handlers.login_handler import LoginHandler
from handlers.logout_handler import LogoutHandler
from handlers.get_department_handler import GetDepartmentsHandler
from handlers.get_teacher_details_handler import GetTeacherDetailsHandler
from handlers.get_course_details_handler import GetCourseDetailsHandler
from handlers.get_teacher_courses_handler import GetTeacherCoursesHandler
from handlers.get_teacher_academic_years_handler import GetTeacherAcademicYearsHandler
from handlers.add_assessment_handler import AddAssessmentHandler
from handlers.get_assessment_by_course_handler import GetAssessmentsByCourseHandler
from handlers.get_enrolled_student_handler import GetEnrolledStudentsHandler
from handlers.upload_marks_handler import UploadMarksHandler
from handlers.get_overall_progress_handler import GetOverallProgressHandler
from handlers.get_at_risk_student_handler import GetAtRiskStudentsHandler
from handlers.get_hod_details_handler import GetHODDetailsHandler
from handlers.get_department_stats_handler import GetDepartmentStatsHandler
from handlers.get_semester_wise_performance_handler import GetSemesterWisePerformanceHandler
from handlers.get_semester_stats_handler import GetSemesterStatsHandler
from handlers.get_semester_graph_handler import GetSemesterGraphHandler
from handlers.get_pending_approval_handler import GetPendingApprovalsHandler
from handlers.pending_count_handler import GetPendingCountHandler
from handlers.approve_account_handler import ApproveAccountHandler
from handlers.reject_account_handler import RejectAccountHandler
from handlers.get_all_teachers_handler import GetAllTeachersHandler
from handlers.get_all_course_handler import GetAllCoursesHandler
from handlers.assign_course_handler import AssignCourseHandler
from handlers.get_assigned_course_handler import GetAssignedCoursesHandler

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
db = DatabaseManager()

@app.post("/signup")
async def signup(request: Request):
    try:
        data = await request.json()
        return SignupHandler(db).handle(data)
    except Exception as e:
        print("Error in signup", e)
        return {"success": False, "message": "Signup failed"}

@app.get("/departments")
def departments():
    try:
        return GetDepartmentsHandler(db).handle()
    except Exception as e:
        print("Error in departments", e)
        return []

@app.post("/login")
async def login(request: Request, response: Response):
    try:
        data = await request.json()
        return LoginHandler(db).handle(data, response)
    except Exception as e:
        print("Error in login", e)
        return {"success": False, "message": "Login failed"}

@app.post("/logout")
def logout(response: Response):
    try:
        return LogoutHandler(db).handle(response)
    except Exception as e:
        print("Error in logout", e)
        return {"success": False}

@app.get("/getTeacherDetails/")
def get_teacher_details(request: Request):
    try:
        return GetTeacherDetailsHandler(db).handle(request)
    except Exception as e:
        print("Error in getTeacherDetails", e)
        return {"success": False}

@app.get("/getCourseDetails/{course_id}")
def get_course_details(request: Request, course_id: int):
    try:
        return GetCourseDetailsHandler(db).handle(request, course_id)
    except Exception as e:
        print("Error in getCourseDetails", e)
        return {"success": False}

@app.get("/getTeacherCourses/")
def get_teacher_courses(request: Request, academic_year: str):
    try:
        return GetTeacherCoursesHandler(db).handle(request, academic_year)
    except Exception as e:
        print("Error in getTeacherCourses", e)
        return []

@app.get("/getTeacherAcademicYears")
def get_teacher_academic_years(request: Request):
    try:
        return GetTeacherAcademicYearsHandler(db).handle(request)
    except Exception as e:
        print("Error in getTeacherAcademicYears", e)
        return []

@app.post("/addAssessment/")
async def add_assessment(request: Request):
    try:
        data = await request.json()
        return AddAssessmentHandler(db).handle(request, data)
    except Exception as e:
        print("Error in addAssessment", e)
        return {"success": False}

@app.get("/getAssessmentsByCourse/{course_id}")
def get_assessments_by_course(request: Request, course_id: int):
    try:
        return GetAssessmentsByCourseHandler(db).handle(request, course_id)
    except Exception as e:
        print("Error in getAssessmentsByCourse", e)
        return []

@app.get("/getEnrolledStudents/{course_id}")
def get_enrolled_students(request: Request, course_id: int):
    try:
        return GetEnrolledStudentsHandler(db).handle(request, course_id)
    except Exception as e:
        print("Error in getEnrolledStudents", e)
        return []

@app.post("/uploadMarks/")
async def upload_marks(request: Request):
    try:
        data = await request.json()
        marks = data
        if isinstance(data, dict):
            marks = data.get("marks", [])
        return UploadMarksHandler(db).handle(request, marks)
    except Exception as e:
        print("Error in uploadMarks", e)
        return {"success": False, "saved": 0}

@app.get("/getOverallProgress/{course_id}")
def get_overall_progress(request: Request, course_id: int):
    try:
        return GetOverallProgressHandler(db).handle(request, course_id)
    except Exception as e:
        print("Error in getOverallProgress", e)
        return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}

@app.get("/getAtRiskStudents/{course_id}")
def get_at_risk_students(request: Request, course_id: int):
    try:
        return GetAtRiskStudentsHandler(db).handle(request, course_id)
    except Exception as e:
        print("Error in getAtRiskStudents", e)
        return []

@app.get("/getHODDetails/")
def get_hod_details(request: Request):
    try:
        return GetHODDetailsHandler(db).handle(request)
    except Exception as e:
        print("Error in getHODDetails", e)
        return {"success": False}

@app.get("/getHODDepartmentStats/")
def get_hod_department_stats(request: Request):
    try:
        return GetDepartmentStatsHandler(db).handle(request)
    except Exception as e:
            print("Error in getHODDepartmentStats", e)
            return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}

@app.get("/getSemesterWisePerformance/")
def get_semester_wise_performance(request: Request):
    try:
        return GetSemesterWisePerformanceHandler(db).handle(request)
    except Exception as e:
        print("Error in getSemesterWisePerformance", e)
        return []

@app.get("/getHODSemesterStats/")
def get_hod_semester_stats(request: Request, semester: int):
    try:
        return GetSemesterStatsHandler(db).handle(request, semester)
    except Exception as e:
        print("Error in getHODSemesterStats", e)
        return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}

@app.get("/getHODSemesterGraph/")
def get_hod_semester_graph(request: Request, semester: int, graphType: str):
    try:
        return GetSemesterGraphHandler(db).handle(request, semester, graphType)
    except Exception as e:
        print("Error in getHODSemesterGraph", e)
        return []

@app.get("/getPendingTeachers/")
def get_pending_teachers(request: Request):
    try:
        return GetPendingApprovalsHandler(db).handle(request)
    except Exception as e:
        print("Error in getPendingTeachers", e)
        return []

@app.get("/getPendingCount/")
def get_pending_count(request: Request):
    try:
        return GetPendingCountHandler(db).handle(request)
    except Exception as e:
        print("Error in getPendingCount", e)
        return {"pending_count": 0}

@app.post("/updateTeacherStatus/")
async def update_teacher_status(request: Request):
    try:
        data = await request.json()
        if data["status"] == "ACTIVE":
            return ApproveAccountHandler(db).handle(request, data["teacher_id"])
        return RejectAccountHandler(db).handle(request, data["teacher_id"])
    except Exception as e:
        print("Error in updateTeacherStatus", e)
        return {"success": False}

@app.get("/getAllTeachers/")
def get_all_teachers(request: Request):
    try:
        return GetAllTeachersHandler(db).handle(request)
    except Exception as e:
        print("Error in getAllTeachers", e)
        return []

@app.get("/getAllCourses/")
def get_all_courses(request: Request):
    try:
        return GetAllCoursesHandler(db).handle(request)
    except Exception as e:
        print("Error in getAllCourses", e)
        return []

@app.post("/assignCourse/")
async def assign_course(request: Request):
    try:
        data = await request.json()
        return AssignCourseHandler(db).handle(request, data)
    except Exception as e:
        print("Error in assignCourse", e)
        return {"success": False}

@app.get("/getAssignedCourses/")
def get_assigned_courses(request: Request):
    try:
        return GetAssignedCoursesHandler(db).handle(request)
    except Exception as e:
        print("Error in getAssignedCourses", e)
        return []
'''

files["handlers/get_department_stats_handler.py"] = '''
from abstract_classes.base_handler import BaseHandler
from managers.hod_manager import HodManager
from utility.cookie_manager import CookieManager

class GetDepartmentStatsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__hod_manager = HodManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetDepartmentStatsHandler:", e)
    def handle(self, request):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}
            dept_id = self.__hod_manager.get_hod_dept_id(teacher_id)
            if dept_id is None:
                return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}
            return self.__hod_manager.get_department_stats(dept_id)
        except Exception as e:
            print("Error in GetDepartmentStatsHandler handle", e)
            return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}
'''

files["handlers/get_pending_approval_handler.py"] = '''
from abstract_classes.base_handler import BaseHandler
from managers.hod_manager import HodManager
from utility.cookie_manager import CookieManager

class GetPendingApprovalsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__hod_manager = HodManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetPendingApprovalsHandler:", e)
    def handle(self, request):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return []
            dept_id = self.__hod_manager.get_hod_dept_id(teacher_id)
            if dept_id is None:
                return []
            return self.__hod_manager.get_pending_teachers(dept_id)
        except Exception as e:
            print("Error in GetPendingApprovalsHandler handle", e)
            return []
'''

files["handlers/reject_account_handler.py"] = '''
from abstract_classes.base_handler import BaseHandler
from managers.hod_manager import HodManager
from utility.cookie_manager import CookieManager

class RejectAccountHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__hod_manager = HodManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in RejectAccountHandler:", e)
    def handle(self, request, teacher_id):
        try:
            hod_id = self.__cookie_manager.get_teacher_id(request)
            if hod_id is None:
                return {"success": False, "message": "Not logged in"}
            result = self.__hod_manager.update_teacher_status(teacher_id, "REJECTED")
            if result is None:
                return {"success": False, "message": "Failed to reject account"}
            return {"success": True}
        except Exception as e:
            print("Error in RejectAccountHandler handle", e)
            return {"success": False, "message": "Failed to reject account"}
'''

for path, code in files.items():
    try:
        with open(path, "w", encoding="utf-8") as f:
            f.write(code.strip() + "\n")
        print("done", path)
    except Exception as e:
        print("failed", path, e)
print("all done")