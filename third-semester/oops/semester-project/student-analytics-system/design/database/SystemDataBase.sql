-- =====================================================
-- Database: SmartStudentAnalyticsSystem
-- Pehle purana database delete karo agar galat spelling wala bana hua hai
-- =====================================================

CREATE DATABASE IF NOT EXISTS SmartStudentAnalyticsSystem;
USE SmartStudentAnalyticsSystem;

-- =====================================================
-- 1. DEPARTMENT Table - Sabse pehle - Kyunki baaki tables is par depend karte hain
-- =====================================================
CREATE TABLE DEPARTMENT (
    dept_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

-- =====================================================
-- 2. TEACHER Table - Signup se banega
-- teacher_id auto banega - User nahi bharega
-- =====================================================
CREATE TABLE TEACHER (
    teacher_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    dept_id INT NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    contact VARCHAR(20),
    FOREIGN KEY (dept_id) REFERENCES DEPARTMENT(dept_id)
);

-- =====================================================
-- 3. STUDENT Table
-- regId university deti hai - Is liye VARCHAR + PRIMARY KEY - Auto nahi
-- Example regId: DS12025206
-- =====================================================
CREATE TABLE STUDENT (
    regId VARCHAR(20) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    dept_id INT NOT NULL,
    program VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    contact VARCHAR(20),
    address VARCHAR(200),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    FOREIGN KEY (dept_id) REFERENCES DEPARTMENT(dept_id)
);

-- =====================================================
-- 4. COURSE Table
-- course_id auto banega
-- course_code university deti hai - Example: CS-301
-- =====================================================
CREATE TABLE COURSE (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    title VARCHAR(100) NOT NULL,
    credit INT NOT NULL,
    dept_id INT NOT NULL,
    FOREIGN KEY (dept_id) REFERENCES DEPARTMENT(dept_id)
);

-- =====================================================
-- 5. TEACHES Table - Teacher kis course ko kis year me parha raha hai
-- Isme apni ID nahi hai - 3 milke Primary Key hain
-- Example: Teacher 101, Course 5, Year 2025-2026
-- =====================================================
CREATE TABLE TEACHES (
    teacher_id INT NOT NULL,
    course_id INT NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    PRIMARY KEY (teacher_id, course_id, academic_year),
    FOREIGN KEY (teacher_id) REFERENCES TEACHER(teacher_id),
    FOREIGN KEY (course_id) REFERENCES COURSE(course_id)
);

-- =====================================================
-- 6. ENROLLMENT Table - Student kis course me kis semester me hai
-- enrollment_id auto banega
-- =====================================================
CREATE TABLE ENROLLMENT (
    enrollment_id INT AUTO_INCREMENT PRIMARY KEY,
    reg_id VARCHAR(20) NOT NULL,
    course_id INT NOT NULL,
    semester INT NOT NULL,
    enrollment_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'ENROLLED',
    FOREIGN KEY (reg_id) REFERENCES STUDENT(regId),
    FOREIGN KEY (course_id) REFERENCES COURSE(course_id)
);

-- =====================================================
-- 7. ASSESSMENT Table - Quiz, Assignment, Mid, Final etc
-- assessment_id auto banega
-- number backend se auto banega - Same type ka count + 1
-- Example: Quiz 1, Quiz 2
-- =====================================================
CREATE TABLE ASSESSMENT (
    assessment_id INT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(50) NOT NULL,
    number INT NOT NULL,
    course_id INT NOT NULL,
    total_marks INT NOT NULL,
    weightage INT NOT NULL,
    date DATE NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    FOREIGN KEY (course_id) REFERENCES COURSE(course_id)
);

-- =====================================================
-- 8. RESULT Table - Student ne assessment me kitne marks liye
-- result_id auto banega
-- =====================================================
CREATE TABLE RESULT (
    result_id INT AUTO_INCREMENT PRIMARY KEY,
    reg_id VARCHAR(20) NOT NULL,
    assessment_id INT NOT NULL,
    obtained_marks INT NOT NULL,
    FOREIGN KEY (reg_id) REFERENCES STUDENT(regId),
    FOREIGN KEY (assessment_id) REFERENCES ASSESSMENT(assessment_id)
);

-- =====================================================
-- 9. ACCOUNTS Table - Login / Signup ke liye
-- account_id auto banega
-- teacher_id TEACHER table se copy hoga
-- status PENDING se start hoga - HOD ACTIVE / REJECTED karega
-- =====================================================
CREATE TABLE ACCOUNTS (
    account_id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    teacher_id INT NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING',
    FOREIGN KEY (teacher_id) REFERENCES TEACHER(teacher_id)
);