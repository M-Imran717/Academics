from abc import ABC,abstractmethod

class BaseManager(ABC):
    def __init__(self,db):
        try:
            if db is None:
                print("Database Object cann't found")
                self.__db = None
            else:
                self.__db = db
        except Exception as e:
            print("Error in BaseManager",e)
            self.__db = None

    def get_db(self):
        try:
            return self.__db
        except Exception as e:
            print("Error in db",e)
            return None
               
    @abstractmethod
    def get_data(self):
        pass

    @abstractmethod
    def save_data(self):
        pass