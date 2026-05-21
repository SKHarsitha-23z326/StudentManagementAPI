const express = require('express');
const router = express.Router();


let students = [
  { id: 1, name: "Harsitha", rollNo: "23Z326", department: "AMCS" },
  { id: 2, name: "Abishek", rollNo: "23Z301", department: "AMCS" }
];


router.get('/', (req, res) => {
  res.status(200).json(students);
});


router.post('/', (req, res) => {
  const { name, rollNo, department } = req.body;

  if (!name || !rollNo || !department) {
    return res.status(400).json({ message: "Validation failed. Missing required fields." });
  }

  const newStudent = {
    id: students.length > 0 ? students[students.length - 1].id + 1 : 1,
    name,
    rollNo,
    department
  };

  students.push(newStudent);
  res.status(201).json({ message: "Student record created successfully.", student: newStudent });
});


router.put('/:id', (req, res) => {
  const studentId = parseInt(req.params.id);
  const { name, rollNo, department } = req.body;

  const student = students.find(s => s.id === studentId);

  if (!student) {
    return res.status(404).json({ message: `Student with ID ${studentId} not found.` });
  }


  if (name) student.name = name;
  if (rollNo) student.rollNo = rollNo;
  if (department) student.department = department;

  res.status(200).json({ message: "Student record updated successfully.", student });
});


router.delete('/:id', (req, res) => {
  const studentId = parseInt(req.params.id);
  const initialLength = students.length;

  students = students.filter(s => s.id !== studentId);

  if (students.length === initialLength) {
    return res.status(404).json({ message: `Student with ID ${studentId} not found.` });
  }

  res.status(200).json({ message: `Student record with ID ${studentId} permanently deleted.` });
});

module.exports = router;