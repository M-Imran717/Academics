# backend/handlers/upload_marks_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.result_manager import ResultManager
from utility.cookie_manager import CookieManager

class UploadMarksHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__result_manager = ResultManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in UploadMarksHandler:", e)

    def handle(self, request, marks):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"success": False, "saved": 0}
            result = self.__result_manager.upload_marks(marks)
            return result
        except Exception as e:
            print("Error in UploadMarksHandler handle", e)
            return {"success": False, "saved": 0}