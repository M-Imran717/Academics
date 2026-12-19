from abstract_classes.base_entity import BaseEntity

class Account(BaseEntity):
    def __init__(self, account_id, email, password, role, teacher_id, status):
        try:
            super().__init__(account_id)
            self.__account_id = account_id
            self.__email = email
            self.__password = password
            self.__role = role
            self.__teacher_id = teacher_id
            self.__status = status
        except Exception as e:
            print("Error in Account:", e)
            self.__account_id = None
            self.__email = None
            self.__password = None
            self.__role = None
            self.__teacher_id = None
            self.__status = None

    def get_id(self):
        try:
            return self.__account_id
        except Exception as e:
            print("Error in get_id:", e)
            return None

    def get_email(self):
        try:
            return self.__email
        except Exception as e:
            print("Error in get_email:", e)
            return None

    def get_password(self):
        try:
            return self.__password
        except Exception as e:
            print("Error in get_password:", e)
            return None

    def get_role(self):
        try:
            return self.__role
        except Exception as e:
            print("Error in get_role:", e)
            return None

    def get_teacher_id(self):
        try:
            return self.__teacher_id
        except Exception as e:
            print("Error in get_teacher_id:", e)
            return None

    def get_status(self):
        try:
            return self.__status
        except Exception as e:
            print("Error in get_status:", e)
            return None