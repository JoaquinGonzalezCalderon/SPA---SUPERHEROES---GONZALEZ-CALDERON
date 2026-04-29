const express = require('express');
const router = express.Router();
const superheroesController = require('../controllers/superheroesController');

router.get('/', superheroesController.getAll);
router.get('/:id', superheroesController.getById);
router.post('/', superheroesController.create);
router.put('/:id', superheroesController.update);
router.delete('/:id', superheroesController.delete);

module.exports = router;
