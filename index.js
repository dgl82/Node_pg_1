const { obtenerPosts, agregarPost } = require("./consultas.js");
const express = require("express"); //Importamos el paquete express
const cors = require("cors"); //Importamos el paquete cors
const app = express(); //Asignamos la instancia de express a la constante app
const puerto = 3000; //Definimos puerto

//middlewares
app.use(cors()); //Habilitamos cors
app.use(express.json()); //Habilitamos el parseo de datos JSON

app.listen(puerto, console.log(`Servidor encendido escuchando puerto ${puerto}`)); //Creamos el puerto de escucha

//Rutas de consultas

app.get("/posts", async (req, res) => {
  try {
    const posts = await obtenerPosts();
    console.log(posts);
    return res.json(posts);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});
