# backend/handlers/get_all_courses_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.hod_manager import HodManager
from utility.cookie_manager import CookieManager

class GetAllCoursesHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__hod_manager = HodManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetAllCoursesHandler:", e)

    def handle(self, request):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return []
            dept_id = self.__hod_manager.get_hod_dept_id(teacher_id)
            if dept_id is None:
                return []
            courses = self.__hod_manager.get_all_courses(dept_id)
            return courses
        except Exception as e:
            print("Error in GetAllCoursesHandler handle", e)
            return []