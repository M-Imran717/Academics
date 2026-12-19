from abstract_classes.base_handler import BaseHandler
from managers.result_manager import ResultManager
from utility.cookie_manager import CookieManager

class GetStudentProgressHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__result_manager = ResultManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetStudentProgressHandler:", e)

    def handle(self, request, course_id, reg_id):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"success": False, "message": "Not logged in"}
            return self.__result_manager.get_student_progress(course_id, reg_id)
        except Exception as e:
            print("Error in GetStudentProgressHandler handle", e)
            return {"success": False, "message": "Failed to get student progress"}
