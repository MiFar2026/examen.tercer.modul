const { Frutas } = require("../model/index");

const getAllFrutas = (req, res) => {
  try {
    Frutas.getAll()
      .then((data) => {
        res.status(200).send(data[0]);
      })
      .catch((error) => res.status(400).json({ msg: error }));
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

const getOneFruta = (req, res) => {
  try {
    // coger el id
    const { id } = req.params;
    // invocar a la función que habla directament con la base de datos y le voy a pasar ese id
    Frutas.getById(id)
      //.then(data => res.status(200).json(data[0][0])) --> es lo mismo que la línea de abajo sin valir si existe data
      .then(([[data]]) =>
        data
          ? res.status(200).json(data)
          : res.status(404).json({ msg: "fruta not found" }),
      )
      .catch((error) => res.status(400).json({ msg: error }));
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

const createFruta = async (req, res) => {

  try {

    const { nombre, precio, unidad } = req.body;

    const fruta = new Frutas(nombre, precio, unidad);

    await fruta.create();

    res.status(201).json({
      msg: "Fruta creada correctamente",
      data: fruta
    });

  } catch (error) {

    res.status(500).json({
      msg: error.message
    });

  } finally {

    console.log("POST realizado");

  }

};

const deleteFruta = (req, res) => {
  try {
    const { id } = req.params;
    Frutas.getById(id)
      .then(([[data]]) => {
        if (!data) {
          res.status(404).json({ msg: "fruta no encontrada" });
        } else {
          Frutas.delete(id)
            .then(() => res.status(200).json({ msg: "fruta borrada" }))
            .catch((error) => res.status(400).json({ msg: error }));
        }
      })
      .catch((error) => res.status(400).json({ msg: error }));
  } catch (error) {
    res.status(500).json({ msg: error });
  }
};

const updateFruta = async (req, res) => {

  try {

    const { id } = req.params;

    const [[data]] = await Frutas.getById(id);

    if (!data) {

      return res.status(404).json({
        msg: "Fruta no encontrada"
      });

    }

    const { nombre, precio, unidad } = req.body;

    const fruta = new Frutas(nombre, precio, unidad);

    await fruta.update(id);

    res.status(200).json({
      msg: "Fruta actualizada correctamente",
      data: fruta
    });

  } catch (error) {

    res.status(500).json({
      msg: error.message
    });

  } finally {

    console.log("PUT realizado");

  }

};

module.exports = { getAllFrutas, getOneFruta, createFruta, deleteFruta, updateFruta };
