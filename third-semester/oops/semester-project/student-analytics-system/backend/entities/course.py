from abstract_classes.base_entity import BaseEntity

class Course(BaseEntity):
    def __init__(self, course_id, course_code, title, credit, dept_id):
        try:
            super().__init__(course_id)
            self.__course_id = course_id
            self.__course_code = course_code
            self.__title = title
            self.__credit = credit
            self.__dept_id = dept_id
        except Exception as e:
            print("Error in Course:", e)
            self.__course_id = None
            self.__course_code = None
            self.__title = None
            self.__credit = None
            self.__dept_id = None

    def get_id(self):
        try:
            return self.__course_id
        except Exception as e:
            print("Error in get_id:", e)
            return None

    def get_course_code(self):
        try:
            return self.__course_code
        except Exception as e:
            print("Error in get_course_code:", e)
            return None

    def get_title(self):
        try:
            return self.__title
        except Exception as e:
            print("Error in get_title:", e)
            return None

    def get_credit(self):
        try:
            return self.__credit
        except Exception as e:
            print("Error in get_credit:", e)
            return None

    def get_dept_id(self):
        try:
            return self.__dept_id
        except Exception as e:
            print("Error in get_dept_id:", e)
            return None