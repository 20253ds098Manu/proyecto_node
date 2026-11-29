import {Router} from "express";
//instancia del router
const tareasRouter = Router();

// vamos a devolver jason
// recibir datos por parametros de la url
// recibir datos por el body

//simulacion de una base de datos
const tareas  = [
    {id:1,nombre:"Tarea 1", completada:false}
]
let siguienteId = 2




// servicios
tareasRouter.get("/", (req,res) => {
    res.status(200) //configuracion del estado de la peticion con status y con .json lo mandamos en fomato json
        .json(tareas)
});

tareasRouter.patch("/:id", (req, res) =>{
    // con rqe.params se encarga de sacar los datos de la ruta
    const id = req.params.id

    // desestructurscion del objeto, saca los datos del objeto en constantes independientes
    const {nombre, completada} = req.body //.dovy para sacar los datos del cuerpo de la peticion

    //validar los datos
    if (!nombre || nombre.trim() === ""){
        res.status(400).json({error: "El nombre es requerido"})
        return
    }

    if (completada === undefined || completada === null){
        res.status(400).json({error:"La completada es requerida"})
        return;
    }

    // == equivalencia abstracta, solo ve los valores y no el tipo de dato
    // === es mas estricto, es qeuivalente al exactamente igual, con el tipo de dato y el dato

    if (id === undefined || id === null){
        res.status(400).json({error: "El id es requerido"})
        return;
    }
    /*
    console.log(id,nombre,completada)

    res.send("servicio funcado")
    */
    //logica de negocio del servicio
    const tarea = tareas.find(tarea => tarea.id === parseInt(id))// el . find lo que hace es encontrar el id que se escribio

    if (!tarea){
        res.status(404).json({error: "Tarea no encontrada"})
        return;
    }
    // en caso de exista se actualiza el objeto que esta en el arreglo
    tarea.nombre = nombre
    tarea.completada = completada

    res.status(200).json(tarea)

})

tareasRouter.get("/:id", (req, res) => {
    const id = parseInt(req.params.id)

    if (isNaN(id)){
        res.status(400).json({error: "El id debe ser un numero"})
        return;
    }

    const tarea = tareas.find(tarea => tarea.id === id)

    if (!tarea){
        res.status(404).json({error: "Tarea no encontrada"})
        return;
    }

    res.status(200).json(tarea)
})

tareasRouter.post("/", (req, res) => {
    const {nombre} = req.body

    if (!nombre || typeof nombre !== "string" || nombre.trim() === ""){
        res.status(400).json({error: "El nombre es requerido"})
        return;
    }

    const nuevaTarea = {id: siguienteId, nombre: nombre.trim(), completada: false}
    siguienteId++
    tareas.push(nuevaTarea)

    res.status(201).json(nuevaTarea)
})

tareasRouter.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id)

    if (isNaN(id)){
        res.status(400).json({error: "El id debe ser un numero"})
        return;
    }

    const posicion = tareas.findIndex(tarea => tarea.id === id)

    if (posicion === -1){
        res.status(404).json({error: "Tarea no encontrada"})
        return;
    }

    const eliminada = tareas.splice(posicion, 1)[0]

    res.status(200).json(eliminada)
})

export default tareasRouter;