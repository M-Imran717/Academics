# backend/handlers/logout_handler.py
from abstract_classes.base_handler import BaseHandler
from utility.cookie_manager import CookieManager

class LogoutHandler(BaseHandler):
    def __init__(self, db):
        try:
            super().__init__(db)
            self.__cookie_manager = CookieManager()
        except Exception as e:
            print("Problem in LogoutHandler:", e)

    def handle(self, response):
        try:
            self.__cookie_manager.delete_cookie(response)
            return {"success": True}
        except Exception as e:
            print("Error in LogoutHandler handle", e)
            return {"success": False}