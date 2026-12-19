# backend/managers/hod_manager.py
from utility.graph_manager import GraphManager
from abstract_classes.base_manager import BaseManager

class HodManager(BaseManager):
    def __init__(self, db):
        try:
            super().__init__(db)
        except Exception as e:
            print("Problem in HodManager:", e)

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

    def get_hod_dept_id(self, teacher_id):
        try:
            query = "SELECT dept_id FROM TEACHER WHERE teacher_id = %s"
            rows = self.get_data(query, (teacher_id,))
            if len(rows) == 0:
                return None
            return rows[0]["dept_id"]
        except Exception as e:
            print("Error in get_hod_dept_id", e)
            return None

    def get_hod_details(self, teacher_id):
        try:
            query = "SELECT TEACHER.name AS hodName, DEPARTMENT.name AS departmentName FROM TEACHER JOIN DEPARTMENT ON TEACHER.dept_id = DEPARTMENT.dept_id WHERE TEACHER.teacher_id = %s"
            rows = self.get_data(query, (teacher_id,))
            if len(rows) == 0:
                return None
            return rows[0]
        except Exception as e:
            print("Error in get_hod_details", e)
            return None

    def get_department_stats(self, dept_id):
        try:
            query = "SELECT COUNT(*) AS total_students FROM STUDENT WHERE dept_id = %s"
            rows = self.get_data(query, (dept_id,))
            total_students = rows[0]["total_students"]
            query = "SELECT AVG(RESULT.obtained_marks / ASSESSMENT.total_marks * 100) AS avg_percentage FROM RESULT JOIN ASSESSMENT ON RESULT.assessment_id = ASSESSMENT.assessment_id JOIN COURSE ON ASSESSMENT.course_id = COURSE.course_id WHERE COURSE.dept_id = %s"
            rows = self.get_data(query, (dept_id,))
            avg_percentage = rows[0]["avg_percentage"]
            if avg_percentage is None:
                avg_percentage = 0
            query = "SELECT COUNT(*) AS total_results, SUM(CASE WHEN RESULT.obtained_marks / ASSESSMENT.total_marks * 100 >= 40 THEN 1 ELSE 0 END) AS passed FROM RESULT JOIN ASSESSMENT ON RESULT.assessment_id = ASSESSMENT.assessment_id JOIN COURSE ON ASSESSMENT.course_id = COURSE.course_id WHERE COURSE.dept_id = %s"
            rows = self.get_data(query, (dept_id,))
            total_results = rows[0]["total_results"]
            passed = rows[0]["passed"]
            if total_results == 0 or passed is None:
                passing_percentage = 0
            else:
                passing_percentage = passed / total_results * 100
            return {"total_students": total_students, "avg_percentage": round(avg_percentage), "passing_percentage": round(passing_percentage), "fail_percentage": round(100 - passing_percentage)}
        except Exception as e:
            print("Error in get_department_stats", e)
            return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}

    def get_semester_wise_performance(self, dept_id):
        try:
            query = "SELECT ENROLLMENT.semester, COUNT(DISTINCT ENROLLMENT.reg_id) AS total_students, ROUND(AVG(RESULT.obtained_marks / ASSESSMENT.total_marks * 100)) AS avg_marks FROM ENROLLMENT JOIN COURSE ON ENROLLMENT.course_id = COURSE.course_id LEFT JOIN ASSESSMENT ON ASSESSMENT.course_id = COURSE.course_id LEFT JOIN RESULT ON RESULT.assessment_id = ASSESSMENT.assessment_id AND RESULT.reg_id = ENROLLMENT.reg_id WHERE COURSE.dept_id = %s GROUP BY ENROLLMENT.semester ORDER BY ENROLLMENT.semester"
            rows = self.get_data(query, (dept_id,))
            return rows
        except Exception as e:
            print("Error in get_semester_wise_performance", e)
            return []

    def get_semester_stats(self, dept_id, semester):
        try:
            query = "SELECT COUNT(DISTINCT ENROLLMENT.reg_id) AS total_students, AVG(RESULT.obtained_marks / ASSESSMENT.total_marks * 100) AS avg_percentage, COUNT(RESULT.result_id) AS total_results, SUM(CASE WHEN RESULT.obtained_marks / ASSESSMENT.total_marks * 100 >= 40 THEN 1 ELSE 0 END) AS passed FROM ENROLLMENT JOIN COURSE ON ENROLLMENT.course_id = COURSE.course_id LEFT JOIN ASSESSMENT ON ASSESSMENT.course_id = COURSE.course_id LEFT JOIN RESULT ON RESULT.assessment_id = ASSESSMENT.assessment_id AND RESULT.reg_id = ENROLLMENT.reg_id WHERE COURSE.dept_id = %s AND ENROLLMENT.semester = %s"
            rows = self.get_data(query, (dept_id, semester))
            total_students = rows[0]["total_students"]
            avg_percentage = rows[0]["avg_percentage"]
            if avg_percentage is None:
                avg_percentage = 0
            total_results = rows[0]["total_results"]
            passed = rows[0]["passed"]
            if total_results == 0 or passed is None:
                passing_percentage = 0
            else:
                passing_percentage = passed / total_results * 100
            return {"total_students": total_students, "avg_percentage": round(avg_percentage), "passing_percentage": round(passing_percentage), "fail_percentage": round(100 - passing_percentage)}
        except Exception as e:
            print("Error in get_semester_stats", e)
            return {"total_students": 0, "avg_percentage": 0, "passing_percentage": 0, "fail_percentage": 0}

    def get_semester_graph(self, dept_id, semester, graph_type):
        try:
            if graph_type == "Subject Wise Average":
                query = "SELECT COURSE.title AS label, AVG(RESULT.obtained_marks / ASSESSMENT.total_marks * 100) AS average FROM ENROLLMENT JOIN COURSE ON ENROLLMENT.course_id = COURSE.course_id JOIN ASSESSMENT ON ASSESSMENT.course_id = COURSE.course_id JOIN RESULT ON RESULT.assessment_id = ASSESSMENT.assessment_id AND RESULT.reg_id = ENROLLMENT.reg_id WHERE COURSE.dept_id = %s AND ENROLLMENT.semester = %s GROUP BY COURSE.title"
            else:
                query = "SELECT ASSESSMENT.type AS label, AVG(RESULT.obtained_marks / ASSESSMENT.total_marks * 100) AS average FROM ENROLLMENT JOIN COURSE ON ENROLLMENT.course_id = COURSE.course_id JOIN ASSESSMENT ON ASSESSMENT.course_id = COURSE.course_id JOIN RESULT ON RESULT.assessment_id = ASSESSMENT.assessment_id AND RESULT.reg_id = ENROLLMENT.reg_id WHERE COURSE.dept_id = %s AND ENROLLMENT.semester = %s GROUP BY ASSESSMENT.type"
            rows = self.get_data(query, (dept_id, semester))
            labels = []
            values = []
            for row in rows:
                labels.append(row["label"])
                values.append(round(float(row["average"])))
            image_url = GraphManager().make_bar_graph(labels, values, graph_type)
            return {"imageUrl": image_url}
        except Exception as e:
            print("Error in get_semester_graph", e)
            return {"imageUrl": ""}

    def get_pending_teachers(self, dept_id):
        try:
            query = "SELECT TEACHER.teacher_id, TEACHER.name, TEACHER.email, TEACHER.contact FROM ACCOUNTS JOIN TEACHER ON ACCOUNTS.teacher_id = TEACHER.teacher_id WHERE ACCOUNTS.status = %s AND TEACHER.dept_id = %s"
            rows = self.get_data(query, ("PENDING", dept_id))
            return rows
        except Exception as e:
            print("Error in get_pending_teachers", e)
            return []

    def get_pending_count(self, dept_id):
        try:
            query = "SELECT COUNT(*) AS pending_count FROM ACCOUNTS JOIN TEACHER ON ACCOUNTS.teacher_id = TEACHER.teacher_id WHERE ACCOUNTS.status = %s AND TEACHER.dept_id = %s"
            rows = self.get_data(query, ("PENDING", dept_id))
            return rows[0]
        except Exception as e:
            print("Error in get_pending_count", e)
            return {"pending_count": 0}

    def update_teacher_status(self, teacher_id, status):
        try:
            query = "UPDATE ACCOUNTS SET status = %s WHERE teacher_id = %s"
            result = self.save_data(query, (status, teacher_id))
            return result
        except Exception as e:
            print("Error in update_teacher_status", e)
            return None

    def get_all_teachers(self, dept_id):
        try:
            query = "SELECT teacher_id, name, email FROM TEACHER WHERE dept_id = %s ORDER BY name"
            rows = self.get_data(query, (dept_id,))
            return rows
        except Exception as e:
            print("Error in get_all_teachers", e)
            return []

    def get_all_courses(self, dept_id):
        try:
            query = "SELECT course_id, course_code, title, credit FROM COURSE WHERE dept_id = %s ORDER BY course_code"
            rows = self.get_data(query, (dept_id,))
            return rows
        except Exception as e:
            print("Error in get_all_courses", e)
            return []

    def assign_course(self, teacher_id, course_id, academic_year):
        try:
            query = "SELECT teacher_id FROM TEACHES WHERE teacher_id = %s AND course_id = %s AND academic_year = %s"
            values = (teacher_id, course_id, academic_year)
            rows = self.get_data(query, values)
            if len(rows) > 0:
                print("Course already assigned")
                return None
            query = "INSERT INTO TEACHES (teacher_id, course_id, academic_year) VALUES (%s, %s, %s)"
            result = self.save_data(query, values)
            return result
        except Exception as e:
            print("Error in assign_course", e)
            return None

    def get_assigned_courses(self, dept_id):
        try:
            query = "SELECT TEACHER.name AS teacher_name, COURSE.course_code, COURSE.title, TEACHES.academic_year FROM TEACHES JOIN TEACHER ON TEACHES.teacher_id = TEACHER.teacher_id JOIN COURSE ON TEACHES.course_id = COURSE.course_id WHERE COURSE.dept_id = %s ORDER BY TEACHES.academic_year DESC"
            rows = self.get_data(query, (dept_id,))
            return rows
        except Exception as e:
            print("Error in get_assigned_courses", e)
            return []
