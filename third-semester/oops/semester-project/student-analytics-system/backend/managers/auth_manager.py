# backend/managers/auth_manager.py
from abstract_classes.base_manager import BaseManager

class AuthManager(BaseManager):
    def __init__(self, db):
        try:
            super().__init__(db)
        except Exception as e:
            print("Problem in AuthManager:", e)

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

    def get_departments(self):
        try:
            query = "SELECT dept_id, name FROM DEPARTMENT ORDER BY dept_id"
            rows = self.get_data(query)
            return rows
        except Exception as e:
            print("Error in get_departments", e)
            return []

    def signup(self, name, email, contact, department, password, role):
        try:
            query = "SELECT account_id FROM ACCOUNTS WHERE email = %s"
            rows = self.get_data(query, (email,))
            if len(rows) > 0:
                return {"success": False, "message": "Email already exists"}
            if str(department).isdigit():
                dept_id = int(department)
            else:
                query = "SELECT dept_id FROM DEPARTMENT WHERE name = %s"
                rows = self.get_data(query, (department,))
                if len(rows) == 0:
                    return {"success": False, "message": "Department not found"}
                dept_id = rows[0]["dept_id"]
            if role not in ["teacher", "hod"]:
                role = "teacher"
            query = "INSERT INTO TEACHER (name, dept_id, email, contact) VALUES (%s, %s, %s, %s)"
            teacher_id = self.save_data(query, (name, dept_id, email, contact))
            if teacher_id is None:
                return {"success": False, "message": "Teacher insert failed"}
            query = "INSERT INTO ACCOUNTS (email, password, role, teacher_id, status) VALUES (%s, %s, %s, %s, %s)"
            account_id = self.save_data(query, (email, password, role, teacher_id, "PENDING"))
            if account_id is None:
                return {"success": False, "message": "Account insert failed"}
            return {"success": True, "message": "Account created, wait for approval"}
        except Exception as e:
            print("Error in signup", e)
            return {"success": False, "message": "Signup failed"}

    def login(self, email, password):
        try:
            query = "SELECT account_id, email, role, teacher_id, status FROM ACCOUNTS WHERE email = %s AND password = %s"
            rows = self.get_data(query, (email, password))
            if len(rows) == 0:
                return {"success": False, "message": "Invalid email or password"}
            if rows[0]["status"] == "PENDING":
                return {"success": False, "message": "pending"}
            if rows[0]["status"] != "ACTIVE":
                return {"success": False, "message": "Account rejected"}
            return {"success": True, "account": rows[0]}
        except Exception as e:
            print("Error in login", e)
            return {"success": False, "message": "Login failed"}

    def logout(self):
        try:
            return {"success": True}
        except Exception as e:
            print("Error in logout", e)
            return {"success": False}