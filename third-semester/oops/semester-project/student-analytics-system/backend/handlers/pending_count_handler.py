# backend/handlers/get_pending_count_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.hod_manager import HodManager
from utility.cookie_manager import CookieManager

class GetPendingCountHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__hod_manager = HodManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetPendingCountHandler:", e)

    def handle(self, request):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"pending_count": 0}
            dept_id = self.__hod_manager.get_hod_dept_id(teacher_id)
            if dept_id is None:
                return {"pending_count": 0}
            count = self.__hod_manager.get_pending_count(dept_id)
            return count
        except Exception as e:
            print("Error in GetPendingCountHandler handle", e)
            return {"pending_count": 0}