from abstract_classes.base_handler import BaseHandler
from managers.auth_manager import AuthManager

class GetDepartmentsHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__auth_manager = AuthManager(db)
        except Exception as e:
            print("Problem in GetDepartmentsHandler:", e)
    def handle(self):
        try:
            return self.__auth_manager.get_departments()
        except Exception as e:
            print("Error in GetDepartmentsHandler handle", e)
            return []
