-- Create the database
CREATE DATABASE IF NOT EXISTS quizdb;
USE quizdb;
-- Users table (students, teachers, admins)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    -- store hashed passwords!
    role ENUM('student', 'teacher', 'admin') NOT NULL
);
-- Courses table
CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    teacher_id INT,
    FOREIGN KEY (teacher_id) REFERENCES users(id)
);
-- Enrollments table (which user is in which course)
CREATE TABLE IF NOT EXISTS enrollments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    course_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
-- Assignments table
CREATE TABLE IF NOT EXISTS assignments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    course_id INT,
    dueDate DATE NOT NULL,
    description TEXT,
    questionPaper VARCHAR(255),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
-- Solutions (submissions) table
CREATE TABLE IF NOT EXISTS solutions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    assignment_id INT,
    student_id INT,
    file_path VARCHAR(255),
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (assignment_id) REFERENCES assignments(id),
    FOREIGN KEY (student_id) REFERENCES users(id)
);
-- Announcements table
CREATE TABLE IF NOT EXISTS announcements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT,
    text TEXT,
    type VARCHAR(50),
    date DATETIME,
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
-- Grades table (optional, for storing results)
CREATE TABLE IF NOT EXISTS grades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    solution_id INT,
    grade VARCHAR(10),
    feedback TEXT,
    FOREIGN KEY (solution_id) REFERENCES solutions(id)
);
CREATE TABLE quizzes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    instructions TEXT,
    questions LONGTEXT,
    -- store as JSON string
    quizFile VARCHAR(255)
);
CREATE TABLE IF NOT EXISTS modules (
    id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT,
    file_path VARCHAR(255),
    uploaded_at DATETIME,
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
ALTER TABLE quizzes
ADD COLUMN course_id INT;
ALTER TABLE quizzes
ADD COLUMN date DATE;
ALTER TABLE quizzes
ADD COLUMN duration INT;
ALTER TABLE quizzes
ADD FOREIGN KEY (course_id) REFERENCES courses(id);
DESCRIBE quizzes;
CREATE TABLE quiz_results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quiz_id INT NOT NULL,
    student_id INT NOT NULL,
    answers TEXT NOT NULL,
    submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    score INT,
    total INT,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id),
    FOREIGN KEY (student_id) REFERENCES users(id)
);