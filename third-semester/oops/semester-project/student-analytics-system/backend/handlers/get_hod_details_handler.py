# backend/handlers/get_hod_details_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.hod_manager import HodManager
from utility.cookie_manager import CookieManager

class GetHODDetailsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__hod_manager = HodManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetHODDetailsHandler:", e)

    def handle(self, request):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"success": False, "message": "Not logged in"}
            details = self.__hod_manager.get_hod_details(teacher_id)
            if details is None:
                return {"success": False, "message": "HOD not found"}
            return details
        except Exception as e:
            print("Error in GetHODDetailsHandler handle", e)
            return {"success": False, "message": "Failed to get HOD details"}