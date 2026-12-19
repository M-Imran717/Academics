from abstract_classes.base_manager import BaseManager
from utility.graph_manager import GraphManager

class ResultManager(BaseManager):
    def __init__(self, db):
        try:
            super().__init__(db)
        except Exception as e:
            print("Problem in ResultManager:", e)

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

    def upload_marks(self, marks):
        try:
            saved = 0
            for item in marks:
                query = "INSERT INTO RESULT (reg_id, assessment_id, obtained_marks) VALUES (%s, %s, %s)"
                result = self.get_db().save_data(query, (item["reg_id"], item["assessment_id"], item["obtained_marks"]))
                if result is not None:
                    saved = saved + 1
            return {"success": True, "saved": saved}
        except Exception as e:
            print("Error in upload_marks", e)
            return {"success": False, "saved": 0}
    def get_overall_progress(self, course_id):
        try:
            query = "SELECT COUNT(DISTINCT ENROLLMENT.reg_id) AS total_students FROM ENROLLMENT WHERE ENROLLMENT.course_id = %s"
            rows = self.get_db().get_data(query, (course_id,))
            total_students = rows[0]["total_students"]

            query = "SELECT STUDENT.name AS name, AVG(RESULT.obtained_marks / ASSESSMENT.total_marks * 100) AS avg_percentage FROM RESULT JOIN ASSESSMENT ON RESULT.assessment_id = ASSESSMENT.assessment_id JOIN STUDENT ON RESULT.reg_id = STUDENT.regId WHERE ASSESSMENT.course_id = %s GROUP BY STUDENT.regId, STUDENT.name ORDER BY avg_percentage DESC"
            students = self.get_db().get_data(query, (course_id,))

            if len(students) == 0:
                return {"class_average": 0, "pass_count": 0, "fail_count": 0, "total_students": total_students, "topper_name": "-", "topper_marks": 0, "assessments": [], "graph_image_url": "", "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}

            total = 0
            pass_count = 0
            for student in students:
                total = total + float(student["avg_percentage"])
                if float(student["avg_percentage"]) >= 40:
                    pass_count = pass_count + 1
            class_average = total / len(students)
            fail_count = len(students) - pass_count
            topper = students[0]

            query = "SELECT ASSESSMENT.assessment_id, ASSESSMENT.type, ASSESSMENT.number, ASSESSMENT.total_marks, ROUND(AVG(RESULT.obtained_marks / ASSESSMENT.total_marks * 100)) AS avg_marks, MAX(RESULT.obtained_marks) AS highest_marks, MIN(RESULT.obtained_marks) AS lowest_marks FROM ASSESSMENT LEFT JOIN RESULT ON RESULT.assessment_id = ASSESSMENT.assessment_id WHERE ASSESSMENT.course_id = %s GROUP BY ASSESSMENT.assessment_id, ASSESSMENT.type, ASSESSMENT.number, ASSESSMENT.total_marks ORDER BY ASSESSMENT.assessment_id"
            assessments = self.get_db().get_data(query, (course_id,))
            for item in assessments:
                if item["avg_marks"] is None:
                    item["avg_marks"] = 0
                if item["highest_marks"] is None:
                    item["highest_marks"] = 0
                if item["lowest_marks"] is None:
                    item["lowest_marks"] = 0
                item["avg_marks"] = int(item["avg_marks"])

            labels = []
            values = []
            for item in assessments:
                labels.append(item["type"] + " " + str(item["number"]))
                values.append(item["avg_marks"])
            graph_image_url = GraphManager().make_bar_graph(labels, values, "Assessment Wise Average")

            passing_percentage = pass_count / len(students) * 100
            pass_fail_graph_url = GraphManager().make_bar_graph(
                ["Pass", "Fail"],
                [round(passing_percentage), round(100 - passing_percentage)],
                "Pass / Fail",
            )
            return {"class_average": round(class_average), "pass_count": pass_count, "fail_count": fail_count, "total_students": total_students, "topper_name": topper["name"], "topper_marks": round(float(topper["avg_percentage"])), "assessments": assessments, "graph_image_url": graph_image_url, "pass_fail_graph_url": pass_fail_graph_url, "avg_percentage": round(class_average), "passing_percentage": round(passing_percentage), "fail_percentage": round(100 - passing_percentage)}
        except Exception as e:
            print("Error in get_overall_progress", e)
            return {"class_average": 0, "pass_count": 0, "fail_count": 0, "total_students": 0, "topper_name": "-", "topper_marks": 0, "assessments": [], "graph_image_url": "", "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}
    def get_at_risk_students(self, course_id):
        try:
            query = "SELECT STUDENT.regId, STUDENT.name, AVG(RESULT.obtained_marks / ASSESSMENT.total_marks * 100) AS avg_percentage FROM RESULT JOIN ASSESSMENT ON RESULT.assessment_id = ASSESSMENT.assessment_id JOIN STUDENT ON RESULT.reg_id = STUDENT.regId WHERE ASSESSMENT.course_id = %s GROUP BY STUDENT.regId, STUDENT.name HAVING avg_percentage < 40 ORDER BY avg_percentage"
            return self.get_db().get_data(query, (course_id,))
        except Exception as e:
            print("Error in get_at_risk_students", e)
            return []

    def get_student_progress(self, course_id, reg_id):
        try:
            query = "SELECT STUDENT.name AS student_name FROM STUDENT WHERE STUDENT.regId = %s"
            rows = self.get_db().get_data(query, (reg_id,))
            if len(rows) == 0:
                return {"success": False, "message": "Student not found"}
            student_name = rows[0]["student_name"]
            query = "SELECT ASSESSMENT.type, ASSESSMENT.number, ASSESSMENT.total_marks, RESULT.obtained_marks, ROUND(RESULT.obtained_marks / ASSESSMENT.total_marks * 100) AS percentage FROM RESULT JOIN ASSESSMENT ON RESULT.assessment_id = ASSESSMENT.assessment_id WHERE ASSESSMENT.course_id = %s AND RESULT.reg_id = %s ORDER BY ASSESSMENT.assessment_id"
            assessments = self.get_db().get_data(query, (course_id, reg_id))
            labels = []
            values = []
            total = 0
            for item in assessments:
                item["percentage"] = int(item["percentage"])
                labels.append(item["type"] + " " + str(item["number"]))
                values.append(item["percentage"])
                total = total + item["percentage"]
            average = round(total / len(assessments)) if len(assessments) > 0 else 0
            graph_image_url = GraphManager().make_bar_graph(labels, values, student_name)
            return {"student_name": student_name, "reg_id": reg_id, "average": average, "assessments": assessments, "graph_image_url": graph_image_url}
        except Exception as e:
            print("Error in get_student_progress", e)
            return {"success": False, "message": "Failed to get student progress"}
