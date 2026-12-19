from abstract_classes.base_manager import BaseManager

class EnrollmentManager(BaseManager):
    def __init__(self, db):
        try:
            super().__init__(db)
        except Exception as e:
            print("Problem in EnrollmentManager:", e)

    def get_data(self, query, values=None):
        try:
            return self.get_db().get_data(query, values)
        except Exception as e:
            print("Can not get data", e)
            return []

    def save_data(self, query, values=None):
        try:
            return self.get_db().save_data(query, values)
        except Exception as e:
            print("Can not save data", e)
            return None

    def get_enrolled_students(self, course_id):
        try:
            query = "SELECT STUDENT.regId, STUDENT.name FROM ENROLLMENT JOIN STUDENT ON ENROLLMENT.reg_id = STUDENT.regId WHERE ENROLLMENT.course_id = %s ORDER BY STUDENT.name"
            return self.get_db().get_data(query, (course_id,))
        except Exception as e:
            print("Error in get_enrolled_students", e)
            return []
