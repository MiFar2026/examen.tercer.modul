//montar mi app
const express = require("express");
const app = express();
const peopleRouter = require('./routes/people');
const frutasRouter = require('./routes/frutas')
const testing = require('./middlewares/test');
const cors = require('cors');

app.use(cors())
app.use(express.json())
app.use(testing)

app.get("/", (request, response) => {
  console.log("console.log de '/' --> Holaaa!");
  response.send("Holaaaa!!");
});

app.use("/api/people", peopleRouter)
app.use("/api/frutas", frutasRouter)



module.exports = app