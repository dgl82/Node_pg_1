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

//Ruta asíncrona para leer los posts de la base de datos
app.get("/posts", async (req, res) => {
  try {
    //Se usa try catch para manejar los errores
    const posts = await obtenerPosts(); //Guardamos el objeto de respuesta en constante "posts"
    return res.json(posts); //Respondemos al frontend el objeto "posts" en formato JSON para que pueda renderizar los posts
  } catch (error) {
    //Capturamos el error
    console.log(error); //Mostramos el error en consola
    return res.status(500).json({ message: "Internal server error" });
  }
});

//Ruta asíncrona para agregar un post a la base de datos
app.post("/posts", async (req, res) => {
  try {
    const { titulo, url, descripcion } = req.body;
    await agregarPost(titulo, url, descripcion);
    res.status(201).send("Post agregado con éxito");
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
});
