const express = require("express");
const mongoose = require("mongoose");
const studentRoutes = require("./routes/studentRoutes");
const Student = require("./models/Student");
require("dotenv").config();
const app = express();
const PORT = 3000;

app.use(express.json());// middleware intialise//
app.use(express.urlencoded({ extended: true }));
app.use(express.urlencoded({ extended: true }));
app.use("/students", studentRoutes);



// Set EJS as the view engine
app.set("view engine", "ejs");
//Matlab: public folder mein rakhi CSS, images aur browser-side JavaScript files ko browser access kar sakta hai.
app.use(express.static("public"));

// Set views folder
app.set("views", "./views");

// MongoDB se connect karne ke liye async function
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully!");

        // Database connect hone ke baad server start hoga
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
}

// Test route
app.get("/", (req, res) => {
    res.send("Student Management API is running!");
});






/*const Student = require("../models/Student");

// Create a new student
const createStudent = async (req, res) => {
    try {
        // Request body se student create karo
        const student = new Student(req.body);

        // Student ko database mein save karo
        const savedStudent = await student.save();

        res.status(201).json(savedStudent);
    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
};
Controller function ko export karo
module.exports = {
    createStudent
};*/






/*// Get all students
app.get("/students", async (req, res) => {
    try {
        // Database se saare students fetch karo
        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});
 
/*
// Get a single student by ID
app.get("/students/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

 */


/*/ Delete student by ID
app.delete("/students/:id", async (req, res) => {
    try {
        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully",
            student: deletedStudent
        });

    } catch (error) {
        res.status(400).json({
            error: error.message
        });
    }
});
 */



// Dashboard route: database se stats aur recent students fetch karke dashboard.ejs ko bhejna
app.get("/dashboard", async (req, res) => {
    try {
        // Total students count nikalna
        const totalStudents = await Student.countDocuments();

        // Unique courses ki list nikal kar unka count lena
        const courses = await Student.distinct("course");
        const totalCourses = courses.length;

        // Latest 5 added students fetch karna (_id descending order mein)
        const recentStudents = await Student.find().sort({ _id: -1 }).limit(5);

        // dashboard.ejs ko teeno expected variables pass karna
        res.render("dashboard", {
            totalStudents,
            totalCourses,
            recentStudents
        });
    } catch (error) {
        res.status(500).send("Unable to load dashboard: " + error.message);
    }
});

connectDB();