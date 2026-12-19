from abstract_classes.base_handler import BaseHandler
from managers.auth_manager import AuthManager
from utility.cookie_manager import CookieManager

class LoginHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__auth_manager = AuthManager(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in LoginHandler:", e)

    def handle(self, data, response):
        try:
            result = self.__auth_manager.login(data["email"], data["password"])
            if result["success"] == False:
                return result
            account = result["account"]
            role = str(account["role"]).upper()
            if role == "TEACHER":
                role = "FACULTY"
            self.__cookie_manager.set_cookie(response, account["teacher_id"], role)
            return {"success": True, "role": role}
        except Exception as e:
            print("Error in LoginHandler handle", e)
            return {"success": False, "message": "Login failed"}
