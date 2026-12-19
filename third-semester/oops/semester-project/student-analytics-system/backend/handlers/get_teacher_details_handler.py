# backend/handlers/get_teacher_details_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.teacher_manager import TeacherManager
from utility.cookie_manager import CookieManager

class GetTeacherDetailsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__teacher_manager = TeacherManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetTeacherDetailsHandler:", e)

    def handle(self, request):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"success": False, "message": "Not logged in"}
            details = self.__teacher_manager.get_teacher_details(teacher_id)
            if details is None:
                return {"success": False, "message": "Teacher not found"}
            return details
        except Exception as e:
            print("Error in GetTeacherDetailsHandler handle", e)
            return {"success": False, "message": "Failed to get teacher details"}