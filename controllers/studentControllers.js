const Student = require("../models/Student");


// Create a new student
const createStudent = async (req, res) => {
    try {
        // Request body se student create karo
        const student = new Student(req.body);

        // Student ko database mein save karo
        const savedStudent = await student.save();

// save ek method hai jo documnet ko mongodb me save karta hai

        res.status(201).json(savedStudent);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
};

// Get all students
const getStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get one student by ID
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Update a student's details
const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete a student
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);// FindBy ....  ye sab mongoose ke built in methods hai //

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Render the students page
const renderStudentsPage = async (req, res) => {
    try {
        const students = await Student.find();

        res.render("students/index", {
            students: students
        });
    } catch (error) {
        res.status(500).send("Unable to load students");
    }
};

// Show the Add Student form
const renderAddStudentPage = (req, res) => {
    res.render("students/add");
};

// Handle Add Student form submission
const addStudentFromForm = async (req, res) => {
    try {
        const student = new Student(req.body);

        await student.save();

        res.redirect("/students/page");
    } catch (error) {
        res.status(400).send(error.message);
    }
};

// Show edit student form
const renderEditStudentPage = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).send("Student not found");
        }

        res.render("students/edit", { student });
    } catch (error) {
        res.status(400).send(error.message);
    }
};

// Update student from EJS form
const updateStudentFromForm = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).send("Student not found");
        }

        res.redirect("/students/page");
    } catch (error) {
        res.status(400).send(error.message);
    }
};
// Delete student from EJS page
const deleteStudentFromForm = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).send("Student not found");
        }

        res.redirect("/students/page");
    } catch (error) {
        res.status(400).send(error.message);
    }
};

const renderDashboard = async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();

        const courses = await Student.distinct("course");

        const recentStudents = await Student.find()
            .sort({ _id: -1 })
            .limit(5);

        res.render("dashboard", {
            totalStudents,
            totalCourses: courses.length,
            recentStudents
        });

    } catch (error) {
        res.status(500).send(error.message);
    }
};

// Controller function ko export karo

module.exports = {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    renderStudentsPage ,
    renderAddStudentPage,
    addStudentFromForm,
    renderEditStudentPage,
    updateStudentFromForm,
    deleteStudentFromForm,
    renderDashboard
};