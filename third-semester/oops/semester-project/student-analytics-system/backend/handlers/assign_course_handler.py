# backend/handlers/assign_course_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.hod_manager import HodManager
from utility.cookie_manager import CookieManager

class AssignCourseHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__hod_manager = HodManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in AssignCourseHandler:", e)

    def handle(self, request, data):
        try:
            hod_id = self.__cookie_manager.get_teacher_id(request)
            if hod_id is None:
                return {"success": False, "message": "Not logged in"}
            result = self.__hod_manager.assign_course(
                data["teacher_id"],
                data["course_id"],
                data["academic_year"]
            )
            if result is None:
                return {"success": False, "message": "Course already assigned to this teacher"}
            return {"success": True}
        except Exception as e:
            print("Error in AssignCourseHandler handle", e)
            return {"success": False, "message": "Failed to assign course"}