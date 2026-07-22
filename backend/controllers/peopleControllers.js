const people = require('../model/collections/peopleModel')

const getPeople = (req, res) => {
  res.status(200).send(people);
}

const getOnePerson = (req, res) => {
  const person = people.find((person) => person.id == req.params.id);
  console.log(person);
  if (person) {
    res.status(200).json(person);
  } else {
    res.status(404).send("Lo siento, no conozco a nadie que se llame así");
  }
}

const createPerson = (req, res) => {
  try {
    //algo
    //añadir una nueva person a mi people
    // -1- donde está esta información  ---> req.body
    const newPerson = req.body;
    // -2- como añadirla a mi array --> array.push
    people.push(newPerson);
    //responder si se ha añadido correctamente --->res.status().send()
    res.status(201).json({ msg: "Persona creada correctamente" });
  } catch (error) {
    //responder que no se ha añadido correctamente  --->res.status().send()
    res.status(500).json({ msg: `Error de servidor: ${error}` });
  } finally {
    //si quiero hacer algo tanto si sale bien como si sale mal
    console.log(people);
  }
}

const updatePerson = (req, res) => {
  try {
    //1- buscar el registro cuyo id sea el que nos están solicitando
    const idSolicitado = req.params.id;
    //2- Si he econtrado el registo que me estaban solicitando, reemplazar los datos de ese registro con los que me estánn enviando a través de la solicitud
    const person = people.find((persona) => persona.id == idSolicitado);
    if (person) {
      //sustituir la información que ya contenía esta person por la nueva información que me estánenviando

      const { name, age, email, id, hobbies } = req.body;
      person.name = name;
      person.age = age;
      person.email = email;
      person.id = id;
      person.hobbies = hobbies;

      //3- respondo a la petición
      res
        .status(200)
        .json({ msg: "person updated successfully", data: person });
      res.redirect("/");
    } else {
      res.status(404).json({ msg: "person not found" });
      //4- si no he encontrado el registro que me estaban solicitando, también responder a la petición
    }
  } catch (error) {
    //responder a la petición si ha habído un error
    res.status(500).json({msg: "sorry, error de servidor"})
  } finally {
    //console.log para ver como quedan mis datos
    console.log(people)
  }
}

const deletePerson = (req, res) => {
  try {
    // 1- encontrar el regirtro que quiero borrar
    const idSolicitado = req.params.id;
    // 2- Borrarlo de mis datos --> array
    const removeIndex = people.findIndex((person) => person.id == idSolicitado); //3 || -1
    if (removeIndex != -1) {
      people.splice(removeIndex, 1);
      res.status(200).json({ msg: "persona eliminada correctamente" });
    } else {
      res.status(404).json({ msg: "persona no encontrada" });
    }
    // 3- Devolver una respuesta
  } catch (error) {
    // si no funciona el TRY
    // 4- Devolver una respuesta ... No se ha borrado correctamente
    res.status(500).json({ msg: "sorry, error de servidor" });
  } finally {
    //5- console.log (o lo que queráis) que nos muestre como quedan nuestros datos después de esta acción
    console.log(people);
  }
}


module.exports = { getPeople, getOnePerson, createPerson, updatePerson, deletePerson }