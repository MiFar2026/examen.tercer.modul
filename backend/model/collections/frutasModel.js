const db = require("../../config/database");

module.exports = class Frutas {

    constructor(nombre, precio, unidad) {

        this.nombre = nombre;
        this.precio = precio;
        this.unidad = unidad;

    }

    static getAll() {

        return db.execute("SELECT * FROM frutas");

    }

    static getById(id) {

        return db.execute(
            "SELECT * FROM frutas WHERE id = ?",
            [id]
        );

    }

    create() {

        return db.execute(

            "INSERT INTO frutas (nombre, precio, unidad) VALUES (?, ?, ?)",

            [
                this.nombre,
                this.precio,
                this.unidad
            ]

        );

    }

    static delete(id) {

        return db.execute(

            "DELETE FROM frutas WHERE id = ?",

            [id]

        );

    }

    update(id) {

        return db.execute(

            "UPDATE frutas SET nombre=?, precio=?, unidad=? WHERE id=?",

            [
                this.nombre,
                this.precio,
                this.unidad,
                id
            ]

        );

    }

};