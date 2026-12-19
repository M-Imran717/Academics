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
