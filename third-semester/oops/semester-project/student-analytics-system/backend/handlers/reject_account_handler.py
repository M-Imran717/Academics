from abstract_classes.base_handler import BaseHandler
from managers.hod_manager import HodManager
from utility.cookie_manager import CookieManager

class RejectAccountHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__hod_manager = HodManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in RejectAccountHandler:", e)
    def handle(self, request, teacher_id):
        try:
            hod_id = self.__cookie_manager.get_teacher_id(request)
            if hod_id is None:
                return {"success": False, "message": "Not logged in"}
            result = self.__hod_manager.update_teacher_status(teacher_id, "REJECTED")
            if result is None:
                return {"success": False, "message": "Failed to reject account"}
            return {"success": True}
        except Exception as e:
            print("Error in RejectAccountHandler handle", e)
            return {"success": False, "message": "Failed to reject account"}
