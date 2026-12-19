from abstract_classes.base_entity import BaseEntity

class Department(BaseEntity):
    def __init__(self, dept_id, name):
        try:
            super().__init__(dept_id)
            self.__dept_id = dept_id
            self.__name = name
        except Exception as e:
            print("Error in Department:", e)
            self.__dept_id = None
            self.__name = None

    def get_id(self):
        try:
            return self.__dept_id
        except Exception as e:
            print("Error in get_id:", e)
            return None

    def get_name(self):
        try:
            return self.__name
        except Exception as e:
            print("Error in get_name:", e)
            return None