# backend/handlers/get_semester_graph_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.hod_manager import HodManager
from utility.cookie_manager import CookieManager

class GetSemesterGraphHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__hod_manager = HodManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in GetSemesterGraphHandler:", e)

    def handle(self, request, semester, graph_type):
        try:
            teacher_id = self.__cookie_manager.get_teacher_id(request)
            if teacher_id is None:
                return {"imageUrl": ""}
            dept_id = self.__hod_manager.get_hod_dept_id(teacher_id)
            if dept_id is None:
                return {"imageUrl": ""}
            graph = self.__hod_manager.get_semester_graph(dept_id, semester, graph_type)
            return graph
        except Exception as e:
            print("Error in GetSemesterGraphHandler handle", e)
            return {"imageUrl": ""}