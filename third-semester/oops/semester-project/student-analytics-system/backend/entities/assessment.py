# backend/entities/assessment.py
from abstract_classes.base_entity import BaseEntity

class Assessment(BaseEntity):
    def __init__(self, assessment_id, assessment_type, number, course_id, total_marks, weightage, date, academic_year):
        try:
            super().__init__(assessment_id)
            self.__assessment_id = assessment_id
            self.__assessment_type = assessment_type
            self.__number = number
            self.__course_id = course_id
            self.__total_marks = total_marks
            self.__weightage = weightage
            self.__date = date
            self.__academic_year = academic_year
        except Exception as e:
            print("Error in Assessment:", e)
            self.__assessment_id = None
            self.__assessment_type = None
            self.__number = None
            self.__course_id = None
            self.__total_marks = None
            self.__weightage = None
            self.__date = None
            self.__academic_year = None

    def get_id(self):
        try:
            return self.__assessment_id
        except Exception as e:
            print("Error in get_id:", e)
            return None

    def get_assessment_type(self):
        try:
            return self.__assessment_type
        except Exception as e:
            print("Error in get_assessment_type:", e)
            return None

    def get_number(self):
        try:
            return self.__number
        except Exception as e:
            print("Error in get_number:", e)
            return None

    def get_course_id(self):
        try:
            return self.__course_id
        except Exception as e:
            print("Error in get_course_id:", e)
            return None

    def get_total_marks(self):
        try:
            return self.__total_marks
        except Exception as e:
            print("Error in get_total_marks:", e)
            return None

    def get_weightage(self):
        try:
            return self.__weightage
        except Exception as e:
            print("Error in get_weightage:", e)
            return None

    def get_date(self):
        try:
            return self.__date
        except Exception as e:
            print("Error in get_date:", e)
            return None

    def get_academic_year(self):
        try:
            return self.__academic_year
        except Exception as e:
            print("Error in get_academic_year:", e)
            return None