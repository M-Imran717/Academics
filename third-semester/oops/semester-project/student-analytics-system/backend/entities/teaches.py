from abstract_classes.base_entity import BaseEntity

class Teaches(BaseEntity):
    def __init__(self, teacher_id, course_id, academic_year):
        try:
            super().__init__(teacher_id)
            self.__teacher_id = teacher_id
            self.__course_id = course_id
            self.__academic_year = academic_year
        except Exception as e:
            print("Error in Teaches:", e)
            self.__teacher_id = None
            self.__course_id = None
            self.__academic_year = None

    def get_id(self):
        try:
            return self.__teacher_id
        except Exception as e:
            print("Error in get_id:", e)
            return None

    def get_teacher_id(self):
        try:
            return self.__teacher_id
        except Exception as e:
            print("Error in get_teacher_id:", e)
            return None

    def get_course_id(self):
        try:
            return self.__course_id
        except Exception as e:
            print("Error in get_course_id:", e)
            return None

    def get_academic_year(self):
        try:
            return self.__academic_year
        except Exception as e:
            print("Error in get_academic_year:", e)
            return None