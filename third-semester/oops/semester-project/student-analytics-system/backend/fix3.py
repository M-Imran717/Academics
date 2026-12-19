files = {}

files["utility/cookie_manager.py"] = '''
class CookieManager:
    def __init__(self):
        try:
            self.__teacher_cookie = "teacher_id"
            self.__role_cookie = "role"
        except Exception as e:
            print("Problem in CookieManager:", e)
            self.__teacher_cookie = "teacher_id"
            self.__role_cookie = "role"

    def set_cookie(self, response, teacher_id, role):
        try:
            response.set_cookie(key=self.__teacher_cookie, value=str(teacher_id), httponly=False, samesite="lax")
            response.set_cookie(key=self.__role_cookie, value=str(role), httponly=False, samesite="lax")
            return True
        except Exception as e:
            print("Error in set_cookie", e)
            return False

    def get_teacher_id(self, request):
        try:
            value = request.cookies.get(self.__teacher_cookie)
            if value is None:
                return None
            return int(value)
        except Exception as e:
            print("Error in get_teacher_id", e)
            return None

    def get_role(self, request):
        try:
            return request.cookies.get(self.__role_cookie)
        except Exception as e:
            print("Error in get_role", e)
            return None

    def delete_cookie(self, response):
        try:
            response.delete_cookie(key=self.__teacher_cookie)
            response.delete_cookie(key=self.__role_cookie)
            return True
        except Exception as e:
            print("Error in delete_cookie", e)
            return False
'''

files["handlers/login_handler.py"] = '''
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
'''

for path, code in files.items():
    try:
        with open(path, "w", encoding="utf-8") as f:
            f.write(code.strip() + "\n")
        print("done", path)
    except Exception as e:
        print("failed", path, e)
print("all done")