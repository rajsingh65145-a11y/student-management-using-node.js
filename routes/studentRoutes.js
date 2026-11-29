const express = require("express");
const router = express.Router();

const {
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
} = require("../controllers/studentControllers");

router.get("/page", renderStudentsPage);
router.get("/add", renderAddStudentPage);
router.post("/", createStudent);
router.get("/", getStudents);
router.get("/:id", getStudentById);
router.patch("/:id", updateStudent);
router.delete("/:id", deleteStudent);
router.post("/add", addStudentFromForm);
router.get("/edit/:id", renderEditStudentPage);
router.post("/edit/:id", updateStudentFromForm);
router.post("/delete/:id", deleteStudentFromForm);
router.get("/dashboard", renderDashboard);

module.exports = router;