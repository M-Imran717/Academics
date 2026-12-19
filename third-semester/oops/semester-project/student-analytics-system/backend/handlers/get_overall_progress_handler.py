# backend/handlers/get_overall_progress_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.result_manager import ResultManager
from utility.cookie_manager import CookieManager

class GetOverallProgressHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__result_manager = ResultManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetOverallProgressHandler:", e)

    def handle(self, request, course_id):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}
            progress = self.__result_manager.get_overall_progress(course_id)
            return progress
        except Exception as e:
            print("Error in GetOverallProgressHandler handle", e)
            return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}