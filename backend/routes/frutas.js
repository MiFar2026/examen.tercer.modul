const express = require("express");
const router = express.Router();
const { getAllFrutas, getOneFruta, createFruta, deleteFruta, updateFruta } = require('../controllers/frutasControllers')

//usar router
router.get('/', getAllFrutas)
router.get('/:id', getOneFruta)
router.post('/', createFruta)
router.delete("/:id", deleteFruta);
router.put('/:id', updateFruta)



module.exports = router