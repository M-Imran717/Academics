# backend/handlers/get_enrolled_students_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.enrollment_manager import EnrollmentManager
from utility.cookie_manager import CookieManager

class GetEnrolledStudentsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__enrollment_manager = EnrollmentManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetEnrolledStudentsHandler:", e)

    def handle(self, request, course_id):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return []
            students = self.__enrollment_manager.get_enrolled_students(course_id)
            return students
        except Exception as e:
            print("Error in GetEnrolledStudentsHandler handle", e)
            return []