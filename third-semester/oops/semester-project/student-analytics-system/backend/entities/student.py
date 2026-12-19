from abstract_classes.base_entity import BaseEntity

class Student(BaseEntity):
    def __init__(self, reg_id, name, dept_id, program, email, contact, address, status):
        try:
            super().__init__(reg_id)
            self.__reg_id = reg_id
            self.__name = name
            self.__dept_id = dept_id
            self.__program = program
            self.__email = email
            self.__contact = contact
            self.__address = address
            self.__status = status
        except Exception as e:
            print("Error in Student:", e)

    def get_id(self):
        try:
            return self.__reg_id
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

    def get_program(self):
        try:
            return self.__program
        except Exception as e:
            print("Error in get_program:", e)
            return None

    def get_email(self):
        try:
            return self.__email
        except Exception as e:
            print("Error in get_email:", e)
            return None

    def get_status(self):
        try:
            return self.__status
        except Exception as e:
            print("Error in get_status:", e)
            return None