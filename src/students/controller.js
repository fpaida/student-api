const db = require("../../db");
const queries = require("./queries");

// Get all students
const getStudents = (req, res) => {
    db.query(queries.getStudents, (error, results) => {
        if (error) throw error;
        res.status(200).json(results.rows);
    });
};

// Get student by ID
const getStudentById = (req, res) => {
    const id = parseInt(req.params.id);

    db.query(queries.getStudentById, [id], (error, results) => {
        if (error) throw error;
        res.status(200).json(results.rows);
    });
};

// Add student
const addStudent = (req, res) => {
    const { first_name, last_name, email } = req.body;

    db.query(
        queries.addStudent,
        [first_name, last_name, email],
        (error) => {
            if (error) throw error;

            res.status(201).send("Student added successfully!");
        }
    );
};

// Update student
const updateStudent = (req, res) => {
    const id = parseInt(req.params.id);
    const { first_name, last_name, email } = req.body;

    db.query(
        queries.updateStudent,
        [first_name, last_name, email, id],
        (error) => {
            if (error) throw error;

            res.status(200).send("Student updated successfully!");
        }
    );
};

// Delete student
const deleteStudent = (req, res) => {
    const id = parseInt(req.params.id);

    db.query(
        queries.deleteStudent,
        [id],
        (error) => {
            if (error) throw error;

            res.status(200).send("Student deleted successfully!");
        }
    );
};

module.exports = {
    getStudents,
    getStudentById,
    addStudent,
    updateStudent,
    deleteStudent,
};