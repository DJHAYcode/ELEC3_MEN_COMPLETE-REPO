var express = require('express');
var route = express.Router();
var studentsController = require('../controllers/studentsController');

route.get('/', studentsController.getAllStudent);

route.get('/create', studentsController.getAddStudent);
route.post('/create', studentsController.createStudent);

route.get('/:id/edit', studentsController.getUpdateStudent);
route.post('/:id/update', studentsController.updateStudent);
route.post('/:id/delete', studentsController.deleteStudent);

route.get('/:id', studentsController.getStudentById);

module.exports = route;