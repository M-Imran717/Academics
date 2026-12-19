from abstract_classes.base_handler import BaseHandler
from managers.assessment_manager import AssessmentManager
from utility.cookie_manager import CookieManager

class AddAssessmentHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__assessment_manager = AssessmentManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in AddAssessmentHandler:", e)
    def handle(self, request, data):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"success": False, "message": "Not logged in"}
            return self.__assessment_manager.add_assessment(data["course_id"], data["type"], data["total_marks"], data["weightage"], data["date"], data["academic_year"])
        except Exception as e:
            print("Error in AddAssessmentHandler handle", e)
            return {"success": False, "message": "Failed to add assessment"}
