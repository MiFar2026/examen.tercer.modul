const { check, validationResult } = require ('express-validator');

const validatorCreatePerson = [
    check("name").exists().notEmpty(),
    check("age").exists().notEmpty(),
    check("email").exists().notEmpty(),
    check("id").exists().notEmpty(),
    check("hobbies").exists().notEmpty(),
    (req, res, next) => {
        try{
            validationResult(req).throw()
            return next()
        }catch(error){
            res.status(403).json({errors: error.array()})
        }
    }
]

module.exports = { validatorCreatePerson }