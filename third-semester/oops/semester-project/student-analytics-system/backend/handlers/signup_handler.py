# backend/handlers/signup_handler.py
from abstract_classes.base_handler import BaseHandler
from managers.auth_manager import AuthManager

class SignupHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__auth_manager = AuthManager(db)
        except Exception as e:
            print("Problem in SignupHandler:", e)

    def handle(self, data):
        try:
            result = self.__auth_manager.signup(
                data["name"],
                data["email"],
                data["contact"],
                data["department"],
                data["password"],
                data["role"]
            )
            return result
        except Exception as e:
            print("Error in SignupHandler handle", e)
            return {"success": False, "message": "Signup failed"}