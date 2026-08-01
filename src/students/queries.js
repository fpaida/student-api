const getStudents =
    "SELECT * FROM students ORDER BY student_id ASC";

const getStudentById =
    "SELECT * FROM students WHERE student_id = $1";

const addStudent =
    "INSERT INTO students (first_name, last_name, email) VALUES ($1, $2, $3)";

const updateStudent =
    "UPDATE students SET first_name = $1, last_name = $2, email = $3 WHERE student_id = $4";

const deleteStudent =
    "DELETE FROM students WHERE student_id = $1";

module.exports = {
    getStudents,
    getStudentById,
    addStudent,
    updateStudent,
    deleteStudent,
};