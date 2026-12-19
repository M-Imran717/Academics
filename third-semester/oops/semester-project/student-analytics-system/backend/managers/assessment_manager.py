from abstract_classes.base_manager import BaseManager

class AssessmentManager(BaseManager):
    def __init__(self, db):
        try:
            super().__init__(db)
        except Exception as e:
            print("Problem in AssessmentManager:", e)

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

    def add_assessment(self, course_id, assessment_type, total_marks, weightage, date, academic_year):
        try:
            query = "SELECT COUNT(*) AS total FROM ASSESSMENT WHERE course_id = %s AND type = %s AND academic_year = %s"
            rows = self.get_db().get_data(query, (course_id, assessment_type, academic_year))
            number = rows[0]["total"] + 1
            query = "INSERT INTO ASSESSMENT (type, number, course_id, total_marks, weightage, date, academic_year) VALUES (%s, %s, %s, %s, %s, %s, %s)"
            result = self.get_db().save_data(query, (assessment_type, number, course_id, total_marks, weightage, date, academic_year))
            if result is None:
                return {"success": False, "message": "Failed to add assessment"}
            return {"success": True, "number": number}
        except Exception as e:
            print("Error in add_assessment", e)
            return {"success": False, "message": "Failed to add assessment"}
    def get_assessments_by_course(self, course_id):
        try:
            query = "SELECT assessment_id, type, number, total_marks, weightage, date, academic_year FROM ASSESSMENT WHERE course_id = %s ORDER BY date"
            return self.get_db().get_data(query, (course_id,))
        except Exception as e:
            print("Error in get_assessments_by_course", e)
            return []
