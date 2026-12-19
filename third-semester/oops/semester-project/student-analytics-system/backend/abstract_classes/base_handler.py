from abc import ABC, abstractmethod

class BaseHandler(ABC):
    def __init__(self, db):
        try:
            if db is None:
                print("Error: DatabaseManager object cannot be None")
                self.__db = None
            else:
                self.__db = db
        except Exception as e:
            print("Error in BaseHandler:", e)
            self.__db = None

    def get_db(self):
        try:
            return self.__db
        except Exception as e:
            print("Error in get_db:", e)
            return None

    @abstractmethod
    def handle(self):
        pass