const express = require('express')
const router = express.Router()
const studentController = require('../controllers/studentController')
const { authenticate, authorize } = require('../controllers/middleware')

router.post('/add-student', authenticate, authorize('admin', 'user'), studentController.addStudent)

router.get('/get-students', authenticate, studentController.getStudents)

router.put('/update-student/:id', authenticate, authorize('admin', 'user'), studentController.updateStudent)

router.delete('/delete-student/:id', authenticate, authorize('admin', 'user'), studentController.deleteStudent)

module.exports = router
