const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    department: { type: String, required: true },
    year: { type: String, required: true },
    rollNo: { type: String, required: true },
    email: { type: String, required: true},
    mobileNo: { type: String, required: true },
    address: { type: String },
    gpa: { type: Number, min: 0, max: 10 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Users' },
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Students', studentSchema);
