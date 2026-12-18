from abc import ABC,abstractmethod

class BaseEntity(ABC):
    def __init__ (self,id):
        try:
            if id is None:
                print("Error:Entity id can not be None")
                self.__id = None
            else:
                self.__id = id
        except Exception as e:
            print("Error in BaseEntity",e)
            self.__id = None
    @abstractmethod
    def get_id(self):
        pass