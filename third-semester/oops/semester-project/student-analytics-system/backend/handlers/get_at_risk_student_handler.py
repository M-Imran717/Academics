from abstract_classes.base_handler import BaseHandler
from managers.result_manager import ResultManager
from utility.cookie_manager import CookieManager

class GetAtRiskStudentsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__result_manager = ResultManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetAtRiskStudentsHandler:", e)
    def handle(self, request, course_id):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return []
            return self.__result_manager.get_at_risk_students(course_id)
        except Exception as e:
            print("Error in GetAtRiskStudentsHandler handle", e)
            return []
