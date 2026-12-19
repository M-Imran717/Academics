# backend/handlers/get_semester_stats_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.hod_manager import HodManager
from utility.cookie_manager import CookieManager

class GetSemesterStatsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__hod_manager = HodManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetSemesterStatsHandler:", e)

    def handle(self, request, semester):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}
            dept_id = self.__hod_manager.get_hod_dept_id(teacher_id)
            if dept_id is None:
                return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}
            stats = self.__hod_manager.get_semester_stats(dept_id, semester)
            return stats
        except Exception as e:
            print("Error in GetSemesterStatsHandler handle", e)
            return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}