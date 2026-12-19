from abstract_classes.base_entity import BaseEntity

class Teacher(BaseEntity):
    def __init__(self, teacher_id, name, dept_id, email, contact):
        try:
            super().__init__(teacher_id)
            self.__teacher_id = teacher_id
            self.__name = name
            self.__dept_id = dept_id
            self.__email = email
            self.__contact = contact
        except Exception as e:
            print("Error in Teacher:", e)
            self.__teacher_id = None
            self.__name = None
            self.__dept_id = None
            self.__email = None
            self.__contact = None

    def get_id(self):
        try:
            return self.__teacher_id
        except Exception as e:
            print("Error in get_id:", e)
            return None

    def get_name(self):
        try:
            return self.__name
        except Exception as e:
            print("Error in get_name:", e)
            return None

    def get_dept_id(self):
        try:
            return self.__dept_id
        except Exception as e:
            print("Error in get_dept_id:", e)
            return None

    def get_email(self):
        try:
            return self.__email
        except Exception as e:
            print("Error in get_email:", e)
            return None

    def get_contact(self):
        try:
            return self.__contact
        except Exception as e:
            print("Error in get_contact:", e)
            return None