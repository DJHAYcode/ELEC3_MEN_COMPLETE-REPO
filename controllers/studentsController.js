const Student = require('../models/students');

module.exports.getAddStudent = (req, res) => {
    res.render('addStudent', { title: 'Add Student' });
};

module.exports.createStudent = async (req, res) => {
    try {
        const student = new Student({
            studentNumber: req.body.studentNumber,
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            age: req.body.age === '' ? undefined : req.body.age,
            course: req.body.course,
            email: req.body.email
        });

        await student.save();
        res.redirect('/students');
    } catch (err) {
        console.log(err.message);
        const status = err.name === 'ValidationError' || err.name === 'CastError' || err.code === 11000 ? 400 : 500;
        res.status(status).send(err.message);
    }
};

module.exports.getAllStudent = async (req, res) => {
    try{
        const students = await Student.find();
        res.render('students', { title: 'Students', students });
    } catch (err) {
        console.log(err.message);
        res.status(500).send(err.message);
    }
};

module.exports.getUpdateStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).send('Student not found');
        }

        res.render('updateStudent', { title: 'Update Student', student });
    } catch (err) {
        console.log(err.message);
        res.status(500).send(err.message);
    }
};

module.exports.updateStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).send('Student not found');
        }

        student.studentNumber = req.body.studentNumber;
        student.firstName = req.body.firstName;
        student.lastName = req.body.lastName;
        student.age = req.body.age === '' ? undefined : req.body.age;
        student.course = req.body.course;
        student.email = req.body.email;

        await student.save();
        res.redirect('/students');
    } catch (err) {
        console.log(err.message);
        const status = err.name === 'ValidationError' || err.name === 'CastError' || err.code === 11000 ? 400 : 500;
        res.status(status).send(err.message);
    }
};

module.exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).send('Student not found');
        }

        res.redirect('/students');
    } catch (err) {
        console.log(err.message);
        res.status(500).send(err.message);
    }
};

module.exports.getStudentById = async (req, res) => {
    try{
        const student = await Student.findById(req.params.id);

        if(!student){
            return res.status(404).send('Student not found');
        }
        res.json(student);
    }catch (err){
        console.log(err.message);
        res.status(500).send(err.message);
    }
};

