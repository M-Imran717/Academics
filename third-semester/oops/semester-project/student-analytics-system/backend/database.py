# backend/database.py
import mysql.connector

class DatabaseManager:
    def __init__(self):
        try:
            self.__host = "localhost"
            self.__user = "root"
            self.__password = "084987"
            self.__database = "SmartStudentAnalyticsSystem"
        except Exception as e:
            print("Problem in DatabaseManager:", e)

    def get_connection(self):
        try:
            connection = mysql.connector.connect(
                host=self.__host,
                user=self.__user,
                password=self.__password,
                database=self.__database
            )
            return connection
        except Exception as e:
            print("Can not connect to database", e)
            return None

    def get_data(self, query, values=None):
        connection = None
        cursor = None
        try:
            connection = self.get_connection()
            if connection is None:
                return []
            cursor = connection.cursor(dictionary=True)
            cursor.execute(query, values)
            rows = cursor.fetchall()
            return rows
        except Exception as e:
            print("Can not get data", e)
            return []
        finally:
            if cursor is not None:
                cursor.close()
            if connection is not None:
                connection.close()

    def save_data(self, query, values=None):
        connection = None
        cursor = None
        try:
            connection = self.get_connection()
            if connection is None:
                return None
            cursor = connection.cursor()
            cursor.execute(query, values)
            connection.commit()
            if cursor.lastrowid != 0:
                return cursor.lastrowid
            return cursor.rowcount
        except Exception as e:
            print("Can not save data", e)
            if connection is not None:
                connection.rollback()
            return None
        finally:
            if cursor is not None:
                cursor.close()
            if connection is not None:
                connection.close()