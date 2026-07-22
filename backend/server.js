// levantar el servidor. App.listen
const app = require ('./app.js');
require("dotenv").config();

const port = process.env.PORT || 3888 || 5018;
app.listen(port, () => {
  console.log(`escuchando en el puerto ${port}`);
});