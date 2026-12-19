# backend/entities/result.py
from abstract_classes.base_entity import BaseEntity

class Result(BaseEntity):
    def __init__(self, result_id, reg_id, assessment_id, obtained_marks):
        try:
            super().__init__(result_id)
            self.__result_id = result_id
            self.__reg_id = reg_id
            self.__assessment_id = assessment_id
            self.__obtained_marks = obtained_marks
        except Exception as e:
            print("Error in Result:", e)
            self.__result_id = None
            self.__reg_id = None
            self.__assessment_id = None
            self.__obtained_marks = None

    def get_id(self):
        try:
            return self.__result_id
        except Exception as e:
            print("Error in get_id:", e)
            return None

    def get_reg_id(self):
        try:
            return self.__reg_id
        except Exception as e:
            print("Error in get_reg_id:", e)
            return None

    def get_assessment_id(self):
        try:
            return self.__assessment_id
        except Exception as e:
            print("Error in get_assessment_id:", e)
            return None

    def get_obtained_marks(self):
        try:
            return self.__obtained_marks
        except Exception as e:
            print("Error in get_obtained_marks:", e)
            return None