# backend/handlers/get_teacher_academic_years_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.teacher_manager import TeacherManager
from utility.cookie_manager import CookieManager

class GetTeacherAcademicYearsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__teacher_manager = TeacherManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetTeacherAcademicYearsHandler:", e)

    def handle(self, request):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return []
            years = self.__teacher_manager.get_teacher_years(teacher_id)
            return years
        except Exception as e:
            print("Error in GetTeacherAcademicYearsHandler handle", e)
            return []