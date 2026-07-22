<template>
  <div class="p-10">

    <h1 class="text-4xl font-bold text-green-700 mb-5">
      Frutería
    </h1>

    <div class="bg-white p-4 rounded shadow mb-6 w-96">

      <h2 class="text-xl font-bold mb-4">
        Nueva fruta
      </h2>

      <input
        v-model="nombre"
        class="border p-2 w-full mb-2"
        placeholder="Nombre"
      >

      <input
        v-model="precio"
        class="border p-2 w-full mb-2"
        placeholder="Precio"
      >

      <input
        v-model="unidad"
        class="border p-2 w-full mb-4"
        placeholder="Unidad"
      >

    <button
  v-if="!idEditar"
  @click="createFruit"
  class="bg-green-600 text-white px-4 py-2 rounded w-full"
>
Agregar fruta
</button>

<button
  v-else
  @click="updateFruit"
  class="bg-yellow-600 text-white px-4 py-2 rounded w-full"
>
Guardar cambios
</button>

    </div>

    <ul>

      <li
        v-for="fruta in frutas"
        :key="fruta.id"
        class="mb-2"
      >

        {{ fruta.nombre }}
        -
        {{ fruta.precio }} €
        ({{ fruta.unidad }})

        <button
          @click="deleteFruit(fruta.id)"
          class="ml-4 bg-red-600 text-white px-3 py-1 rounded"
        >
          Eliminar
        </button>

<button
  @click="loadFruit(fruta)"
  class="ml-2 bg-yellow-500 text-white px-3 py-1 rounded"
>
  Editar
</button>

      </li>

    </ul>

  </div>
</template>

<script>
export default {

  data() {
    return {
  frutas: [],
  idEditar: null,
  nombre: "",
  precio: "",
  unidad: ""
};
  },

  mounted() {
    this.getFruits();
  },

  methods: {
    loadFruit(fruta) {

  this.idEditar = fruta.id;
  this.nombre = fruta.nombre;
  this.precio = fruta.precio;
  this.unidad = fruta.unidad;

},

async updateFruit() {

  try {

    await fetch(`http://localhost:5888/api/frutas/${this.idEditar}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({

        nombre: this.nombre,
        precio: this.precio,
        unidad: this.unidad

      })

    });

    this.idEditar = null;
    this.nombre = "";
    this.precio = "";
    this.unidad = "";

    this.getFruits();

  } catch (error) {

    console.log(error);

  } finally {

    console.log("PUT finalizado");

  }

},

    async getFruits() {

      try {

        const response = await fetch("http://localhost:5888/api/frutas");

        const data = await response.json();

        this.frutas = data;

      } catch (error) {

        console.log(error);

      } finally {

        console.log("GET finalizado");

      }

    },

    async createFruit() {

      try {

        await fetch("http://localhost:5888/api/frutas", {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            nombre: this.nombre,
            precio: this.precio,
            unidad: this.unidad

          })

        });

        this.nombre = "";
        this.precio = "";
        this.unidad = "";

        this.getFruits();

      } catch (error) {

        console.log(error);

      } finally {

        console.log("POST finalizado");

      }

    },

    async deleteFruit(id) {

      try {

        await fetch(`http://localhost:5888/api/frutas/${id}`, {

          method: "DELETE"

        });

        this.getFruits();

      } catch (error) {

        console.log(error);

      } finally {

        console.log("DELETE finalizado");

      }

    }

  }

};
</script>