const Student = require('../models/student');

exports.addStudent = async (req, res) => {
    try {
        const { name, department, year, rollNo, email, mobileNo, address, gpa } = req.body;

        const student = await Student.create({
            name,
            department,
            year,
            rollNo,
            email,
            mobileNo,
            address,
            gpa,
            createdBy: req.user.id
        });

        res.json({ status: true, message: 'Student added successfully !!', data: student });
    } catch (error) {
        console.log('Error:', error);
        res.json({ status: false, message: 'Internal server error', error: error.message });
    }
};

exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find({ createdBy: req.user.id });
        res.json({ status: true, message: students });
    } catch (error) {
        console.log('Error:', error);
        res.json({ status: false, message: 'Internal server error' });
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const id = req.params.id;
        const { name, department, year, rollNo, email, mobileNo, address, gpa } = req.body;

        const student = await Student.findByIdAndUpdate(
            id,
            { name, department, year, rollNo, email, mobileNo, address, gpa },
            { new: true }
        );

        res.json({ status: true, message: 'Student updated successfully', data: student });
    } catch (error) {
        console.log('Error:', error);
        res.json({ status: false, message: 'Internal server error !!' });
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const id = req.params.id;
        await Student.findByIdAndDelete(id);
        res.json({ status: true, message: 'Student deleted successfully !!' });
    } catch (error) {
        console.log('Error:', error);
        res.json({ status: false, message: 'Internal server error' });
    }
};
