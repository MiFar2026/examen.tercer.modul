const express = require("express");
const router = express.Router();
const { getPeople, getOnePerson, createPerson, updatePerson, deletePerson } = require('../controllers/peopleControllers')
const { validatorCreatePerson } = require('../middlewares/validators/peopleValidators')

router.get("/", getPeople);

router.get("/:id", getOnePerson);

router.post("/", validatorCreatePerson, createPerson);
//Put
router.put("/:id", validatorCreatePerson, updatePerson);
// delete
router.delete("/:id", deletePerson);


module.exports = router;
