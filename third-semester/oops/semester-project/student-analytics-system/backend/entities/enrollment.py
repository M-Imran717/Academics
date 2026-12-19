from abstract_classes.base_entity import BaseEntity

class Enrollment(BaseEntity):
    def __init__(self, enrollment_id, reg_id, course_id, semester, enrollment_date, status):
        try:
            super().__init__(enrollment_id)
            self.__enrollment_id = enrollment_id
            self.__reg_id = reg_id
            self.__course_id = course_id
            self.__semester = semester
            self.__enrollment_date = enrollment_date
            self.__status = status
        except Exception as e:
            print("Error in Enrollment:", e)
            self.__enrollment_id = None
            self.__reg_id = None
            self.__course_id = None
            self.__semester = None
            self.__enrollment_date = None
            self.__status = None

    def get_id(self):
        try:
            return self.__enrollment_id
        except Exception as e:
            print("Error in get_id:", e)
            return None

    def get_reg_id(self):
        try:
            return self.__reg_id
        except Exception as e:
            print("Error in get_reg_id:", e)
            return None

    def get_course_id(self):
        try:
            return self.__course_id
        except Exception as e:
            print("Error in get_course_id:", e)
            return None

    def get_semester(self):
        try:
            return self.__semester
        except Exception as e:
            print("Error in get_semester:", e)
            return None

    def get_enrollment_date(self):
        try:
            return self.__enrollment_date
        except Exception as e:
            print("Error in get_enrollment_date:", e)
            return None

    def get_status(self):
        try:
            return self.__status
        except Exception as e:
            print("Error in get_status:", e)
            return None