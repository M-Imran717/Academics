# backend/handlers/get_assessments_by_course_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.assessment_manager import AssessmentManager
from utility.cookie_manager import CookieManager

class GetAssessmentsByCourseHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__assessment_manager = AssessmentManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetAssessmentsByCourseHandler:", e)

    def handle(self, request, course_id):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return []
            assessments = self.__assessment_manager.get_assessments_by_course(course_id)
            return assessments
        except Exception as e:
            print("Error in GetAssessmentsByCourseHandler handle", e)
            return []