from abstract_classes.base_handler import BaseHandler
from managers.teacher_manager import TeacherManager
from utility.cookie_manager import CookieManager

class GetTeacherCoursesHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__teacher_manager = TeacherManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetTeacherCoursesHandler:", e)

    def handle(self, request, academic_year):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return []
            courses = self.__teacher_manager.get_teacher_courses(teacher_id, academic_year)
            return courses
        except Exception as e:
            print("Error in GetTeacherCoursesHandler handle", e)
            return []