# backend/handlers/get_course_details_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.course_manager import CourseManager
from utility.cookie_manager import CookieManager

class GetCourseDetailsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__course_manager = CourseManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetCourseDetailsHandler:", e)

    def handle(self, request, course_id):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"success": False, "message": "Not logged in"}
            details = self.__course_manager.get_course_details(course_id)
            if details is None:
                return {"success": False, "message": "Course not found"}
            return details
        except Exception as e:
            print("Error in GetCourseDetailsHandler handle", e)
            return {"success": False, "message": "Failed to get course details"}